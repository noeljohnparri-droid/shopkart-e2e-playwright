import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Order details screen (/orders/{orderNumber}).
 * Sprint 1 only needed the header. SKQA-104 and SKQA-105 extend this page object
 * (cancel button and tooltip, refund button, payment summary, refund rows, timeline,
 * "More actions" menu, and the cancel/refund dialogs as components).
 */
export class OrderDetailsPage extends BasePage {
  readonly orderNumber: Locator;
  readonly status: Locator;
  readonly pageError: Locator;

  constructor(page: Page) {
    super(page);
    this.orderNumber = page.getByTestId('order-number');
    this.status = page.locator('#order-status-badge').getByTestId('order-status');
    this.pageError = page.getByTestId('page-error');
  }

  async goto(orderNumber: string): Promise<void> {
    await this.page.goto(`/orders/${orderNumber}`);
    await expect(this.orderNumber).toHaveText(orderNumber);
  }
}
