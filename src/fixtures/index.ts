import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { env } from '../config/env';
import { users } from '../data/users';
import { ShopKartDb } from '../db/ShopKartDb';
import { AuthApi } from '../api/AuthApi';
import { OrdersApi } from '../api/OrdersApi';
import { TestDataFactory } from '../api/TestDataFactory';
import { LoginPage } from '../pages/LoginPage';
import { OrdersPage } from '../pages/OrdersPage';
import { OrderDetailsPage } from '../pages/OrderDetailsPage';

/**
 * API endpoints called as one logged-in user.
 * SKQA-202 adds `refunds: RefundsApi` here.
 */
export interface ApiClient {
  orders: OrdersApi;
}

async function apiClientFor(request: APIRequestContext, email: string): Promise<ApiClient> {
  const token = await new AuthApi(request).getToken(email, env.password);
  return { orders: new OrdersApi(request, token) };
}

type TestFixtures = {
  // Page objects. Add new ones here as you create them (e.g. createOrderPage in SKQA-106).
  loginPage: LoginPage;
  ordersPage: OrdersPage;
  orderDetailsPage: OrderDetailsPage;
  // API client logged in as the agent. SKQA-202 adds supervisorApi, SKQA-205 adds viewerApi.
  agentApi: ApiClient;
  // Creates fresh orders owned by the current test
  dataFactory: TestDataFactory;
};

type WorkerFixtures = {
  // One read-only DB connection per worker process
  db: ShopKartDb;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  ordersPage: async ({ page }, use) => use(new OrdersPage(page)),
  orderDetailsPage: async ({ page }, use) => use(new OrderDetailsPage(page)),

  agentApi: async ({ request }, use) => use(await apiClientFor(request, users.agent.email)),

  dataFactory: async ({ agentApi }, use) => use(new TestDataFactory(agentApi.orders)),

  db: [
    async ({}, use) => {
      const db = new ShopKartDb();
      await use(db);
      db.close();
    },
    { scope: 'worker' },
  ],
});

export { expect };
