import { test, expect } from '@fixtures';
import { env } from '@src/config/env';
import { users } from '@src/data/users';

// SKQA-102: migrated from LoginTest.java (TC_LOGIN_01..03)

// These tests are about logging in, so start WITHOUT the saved session
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('AUTH-01: agent can log in with valid credentials', { tag: ['@smoke', '@regression'] }, async ({ page, loginPage, ordersPage }) => {
    await loginPage.login(users.agent.email, env.password);

    await expect(page).toHaveURL(/\/orders$/);
    await expect(ordersPage.heading).toBeVisible();
    await expect(ordersPage.loggedInUser).toHaveText(users.agent.fullName);
    await expect(ordersPage.userRole).toHaveText('AGENT');
  });

  test('AUTH-01: wrong password shows an error', { tag: '@regression' }, async ({ page, loginPage }) => {
    await loginPage.login(users.agent.email, 'WrongPass@1');

    await expect(loginPage.errorMessage).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/login/);
  });

  test('AUTH-01: empty email and password are rejected', { tag: '@regression' }, async ({ loginPage }) => {
    await loginPage.signInButton.click();

    await expect(loginPage.errorMessage).toHaveText('Please enter your email and password');
  });

  test('AUTH-03: opening a page while logged out redirects to login', { tag: '@regression' }, async ({ page }) => {
    await page.goto('/orders/ORD-100003');

    await expect(page).toHaveURL(/\/login\?next=%2Forders%2FORD-100003/);
  });
});
