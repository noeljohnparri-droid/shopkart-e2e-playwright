import { request, type FullConfig } from '@playwright/test';
import { env } from './src/config/env';

/**
 * Runs once before all tests:
 * 1. Fails fast with a clear message if the app isn't running.
 * 2. Records which build is under test (used by knownBug()).
 * 3. Re-seeds the test data so every run starts from the same state.
 */
export default async function globalSetup(_config: FullConfig): Promise<void> {
  const api = await request.newContext({ baseURL: env.baseUrl });
  try {
    let health;
    try {
      health = await api.get('/api/health', { timeout: 10_000 });
    } catch {
      throw new Error(`ShopKart is not reachable at ${env.baseUrl}. Start it with "npm start" in the shopkart-app folder.`);
    }
    if (!health.ok()) throw new Error(`ShopKart health check failed: HTTP ${health.status()}`);
    const { build } = (await health.json()) as { build: string };
    process.env.SHOPKART_BUILD_UNDER_TEST = build;

    const reset = await api.post('/api/test/reset', { headers: { 'x-test-api-key': env.testApiKey } });
    if (!reset.ok()) throw new Error(`Test data reset failed: HTTP ${reset.status()} ${await reset.text()}`);

    console.log(`\n  ShopKart build under test: ${build} (${env.baseUrl}), test data reset\n`);
  } finally {
    await api.dispose();
  }
}
