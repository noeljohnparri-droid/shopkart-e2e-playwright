import { defineConfig, devices } from '@playwright/test';
import { authFile, env } from './src/config/env';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',

  // Each test creates its own data, so tests can run in parallel
  fullyParallel: true,
  workers: isCI ? 2 : undefined,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,

  timeout: 30_000,
  expect: { timeout: 7_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],

  use: {
    baseURL: env.baseUrl,
    channel: process.env.BROWSER_CHANNEL || undefined,
    testIdAttribute: 'data-testid',
    trace: isCI ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
  },

  projects: [
    // 1. Log in once per role and save the browser session (cookies) to .auth/*.json
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    // 2. API tests: no browser needed
    {
      name: 'api',
      testDir: './tests/api',
    },

    // 3. UI tests in Chrome, logged in as the agent by default
    {
      name: 'chromium',
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1366, height: 900 },
        storageState: authFile.agent,
      },
    },

    // Cross-browser runs are one block each. Uncomment when needed:
    // {
    //   name: 'firefox',
    //   testDir: './tests/ui',
    //   dependencies: ['setup'],
    //   use: { ...devices['Desktop Firefox'], storageState: authFile.agent },
    // },
  ],
});
