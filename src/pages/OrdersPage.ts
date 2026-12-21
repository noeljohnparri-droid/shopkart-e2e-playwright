import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class OrdersPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly statusFilter: Locator;
  readonly searchButton: Locator;
  readonly clearButton: Locator;
  readonly rows: Locator;
  readonly orderLinks: Locator;
  readonly rowStatuses: Locator;
  readonly loading: Locator;
  readonly emptyState: Locator;
  readonly resultCount: Locator;
  readonly pageInfo: Locator;
  readonly nextPageButton: Locator;
  readonly previousPageButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Orders', level: 1 });
    this.searchInput = page.getByTestId('search-input');
    this.statusFilter = page.getByTestId('status-filter');
    this.searchButton = page.getByTestId('search-btn');
    this.clearButton = page.getByRole('button', { name: 'Clear' });
    this.rows = page.getByTestId('order-row');
    this.orderLinks = this.rows.getByTestId('order-link');
    this.rowStatuses = this.rows.getByTestId('order-status');
    this.loading = page.getByText('Loading orders…');
    this.emptyState = page.getByTestId('empty-state');
    this.resultCount = page.getByTestId('result-count');
    this.pageInfo = page.getByTestId('page-info');
    this.nextPageButton = page.getByRole('button', { name: /Next/ });
    this.previousPageButton = page.getByRole('button', { name: /Prev/ });
  }

  async goto(): Promise<void> {
    await this.page.goto('/orders');
    await this.waitForResults();
  }

  /** The table is cleared and a spinner shown while the API call runs. Wait until it's done. */
  async waitForResults(): Promise<void> {
    await expect(this.loading).toBeHidden();
    await expect(this.pageInfo).not.toBeEmpty();
  }

  async search(text: string): Promise<void> {
    await this.searchInput.fill(text);
    await this.searchButton.click();
    await this.waitForResults();
  }

  async filterByStatus(status: string): Promise<void> {
    await this.statusFilter.selectOption(status);
    await this.searchButton.click();
    await this.waitForResults();
  }

  /** The table row of one order */
  row(orderNumber: string): Locator {
    return this.page.locator(`[data-testid="order-row"][data-order-number="${orderNumber}"]`);
  }

  async openOrder(orderNumber: string): Promise<void> {
    await this.row(orderNumber).getByRole('link', { name: orderNumber }).click();
  }
}
