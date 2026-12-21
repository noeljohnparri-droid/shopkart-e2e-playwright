import { test, expect } from '@fixtures';
import { env } from '@src/config/env';
import { users } from '@src/data/users';
import { seededOrders } from '@src/data/orders';

// SKQA-101: framework smoke. Proves the three layers (HTTP API, auth, database) are wired up.

test.describe('Framework smoke', () => {
  test('environment is UP and reports its build', { tag: ['@smoke', '@regression'] }, async ({ request }) => {
    const response = await request.get('/api/health');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('UP');
    expect(body.build).toBe(env.buildUnderTest);
  });

  test('API login returns a token for the agent', { tag: ['@smoke', '@regression'] }, async ({ request }) => {
    const response = await request.post('/api/auth/login', {
      data: { email: users.agent.email, password: env.password },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toEqual(expect.any(String));
    expect(body.user).toEqual({ email: users.agent.email, fullName: users.agent.fullName, role: 'AGENT' });
  });

  test('API and database agree on a seeded order', { tag: ['@smoke', '@regression'] }, async ({ request, db }) => {
    const { orderNumber } = seededOrders.deliveredCard;
    const login = await request.post('/api/auth/login', { data: { email: users.agent.email, password: env.password } });
    const { token } = await login.json();

    const response = await request.get(`/api/orders/${orderNumber}`, { headers: { Authorization: `Bearer ${token}` } });
    expect(response.status()).toBe(200);
    const apiOrder = await response.json();

    const dbOrder = db.getOrder(orderNumber);
    expect(dbOrder, 'order exists in DB').toBeDefined();
    expect(apiOrder.orderTotal).toBe(dbOrder!.order_total);
    expect(apiOrder.status).toBe(dbOrder!.status);
  });
});
