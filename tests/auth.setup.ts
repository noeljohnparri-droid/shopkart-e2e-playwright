import { test as setup, expect } from '@playwright/test';
import { authFile, env } from '../src/config/env';
import { users } from '../src/data/users';
import { LoginPage } from '../src/pages/LoginPage';

/*
 * Logs in through the UI once per role and saves the session cookie.
 * UI tests then start already logged in (storageState), instead of logging in every time
 * like the legacy Selenium suite did (~3 s saved per test).
 */
const roles = [
  { user: users.agent, file: authFile.agent },
  { user: users.supervisor, file: authFile.supervisor },
  { user: users.viewer, file: authFile.viewer },
];

for (const { user, file } of roles) {
  setup(`authenticate as ${user.role}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.email, env.password);

    await expect(page).toHaveURL(/\/orders$/);
    await expect(page.getByTestId('logged-in-user')).toHaveText(user.fullName);

    await page.context().storageState({ path: file });
  });
}
