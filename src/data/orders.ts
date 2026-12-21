/**
 * Seeded orders that tests may READ but should not change.
 * Tests that change an order (cancel, refund, advance) create their own fresh order
 * through the API (see TestDataFactory), so tests can run in parallel and in any order.
 */
export const seededOrders = {
  placedCard: { orderNumber: 'ORD-100001', total: 1999 },
  shipped: { orderNumber: 'ORD-100002', total: 4999 },
  deliveredCard: { orderNumber: 'ORD-100003', total: 1999, customerName: 'Kavya Nair', customerEmail: 'kavya.nair@example.com' },
  /** Delivered 45 days ago: outside the 30-day refund window */
  deliveredOutsideWindow: { orderNumber: 'ORD-100005', total: 2499 },
  /** Card on file is expired: refunds end up FAILED */
  expiredCard: { orderNumber: 'ORD-100008', total: 3999 },
  cancelled: { orderNumber: 'ORD-100009', total: 799 },
  fullyRefunded: { orderNumber: 'ORD-100011', total: 2499 },
} as const;

export const products = {
  headphones: { sku: 'SKU-HP-001', name: 'Wireless Headphones', price: 1999 },
  smartWatch: { sku: 'SKU-SW-003', name: 'Smart Watch', price: 4999 },
  tablet: { sku: 'SKU-TB-006', name: 'Android Tablet', price: 12499 },
  usbCable: { sku: 'SKU-CB-008', name: 'USB-C Cable (2-pack)', price: 349 },
} as const;

/** Amount above which a refund needs supervisor approval (REF-11) */
export const APPROVAL_THRESHOLD = 5000;
