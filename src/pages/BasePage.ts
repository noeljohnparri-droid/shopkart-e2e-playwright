import { type Locator, type Page } from '@playwright/test';

/** Header, navigation and toast messages shared by every logged-in page. */
export abstract class BasePage {
  readonly buildBanner: Locator;
  readonly loggedInUser: Locator;
  readonly userRole: Locator;
  readonly logoutButton: Locator;
  readonly navOrders: Locator;
  readonly navCreateOrder: Locator;
  readonly navApprovals: Locator;
  readonly approvalsCount: Locator;
  readonly toast: Locator;

  constructor(protected readonly page: Page) {
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    this.buildBanner = page.locator('.env-banner');
    this.loggedInUser = page.getByTestId('logged-in-user');
    this.userRole = page.getByTestId('user-role');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.navOrders = nav.getByRole('link', { name: 'Orders' });
    this.navCreateOrder = nav.getByRole('link', { name: 'Create Order' });
    this.navApprovals = nav.getByRole('link', { name: /Approvals/ });
    this.approvalsCount = page.getByTestId('approvals-count');
    this.toast = page.getByTestId('toast').last();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
    await this.page.waitForURL('**/login');
  }
}
