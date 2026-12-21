import { test, expect } from '@fixtures';
import { seededOrders } from '@src/data/orders';

// SKQA-103: migrated from OrderSearchTest.java (TC_SEARCH_01..03) and OrderDetailsTest.java (TC_ORD_02)

test.describe('Order search', () => {
  test.beforeEach(async ({ ordersPage }) => {
    await ordersPage.goto();
  });

  test('ORD-01: orders list shows 10 orders per page', { tag: '@regression' }, async ({ ordersPage }) => {
    await expect(ordersPage.rows).toHaveCount(10);
    await expect(ordersPage.pageInfo).toHaveText(/^Page 1 of \d+$/);
    await expect(ordersPage.previousPageButton).toBeDisabled();
  });

  test('ORD-02: search by exact order number returns only that order', { tag: ['@smoke', '@regression'] }, async ({ ordersPage }) => {
    const { orderNumber } = seededOrders.deliveredCard;

    await ordersPage.search(orderNumber);

    await expect(ordersPage.rows).toHaveCount(1);
    await expect(ordersPage.orderLinks).toHaveText([orderNumber]);
  });

  test('ORD-03: status filter shows only orders in that status', { tag: '@regression' }, async ({ ordersPage }) => {
    await ordersPage.filterByStatus('DELIVERED');

    await expect(ordersPage.rows.first()).toBeVisible();
    for (const status of await ordersPage.rowStatuses.allInnerTexts()) {
      expect(status).toBe('DELIVERED');
    }
  });

  test('ORD-02: unknown order number shows the empty state', { tag: '@regression' }, async ({ ordersPage }) => {
    await ordersPage.search('ORD-000000');

    await expect(ordersPage.emptyState).toBeVisible();
    await expect(ordersPage.rows).toHaveCount(0); // no 10-second implicit-wait penalty any more
  });

  test('ORD-01: opening an order from the list shows its details', { tag: '@regression' }, async ({ page, ordersPage, orderDetailsPage }) => {
    const { orderNumber } = seededOrders.shipped;
    // Search first: other tests running in parallel create new orders, which can push this one to page 2
    await ordersPage.search(orderNumber);

    await ordersPage.openOrder(orderNumber);

    await expect(page).toHaveURL(new RegExp(`/orders/${orderNumber}$`));
    await expect(orderDetailsPage.orderNumber).toHaveText(orderNumber);
    await expect(orderDetailsPage.status).toHaveText('SHIPPED');
  });
});
