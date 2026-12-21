import path from 'node:path';

const projectRoot = path.resolve(__dirname, '..', '..');

// Load .env (git-ignored) if it exists. Real environment variables (e.g. from Jenkins) win over the file.
try {
  process.loadEnvFile(path.join(projectRoot, '.env'));
} catch {
  // No .env file: rely on real environment variables.
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value;
}

export const env = {
  /** ShopKart environment under test */
  baseUrl: process.env.BASE_URL ?? 'http://localhost:3000',

  /** Header value for POST /api/test/reset */
  testApiKey: process.env.TEST_API_KEY ?? 'local-test-key',

  /** SQLite file of the app under test. Relative paths are resolved from this repo's root. */
  dbPath: path.resolve(projectRoot, process.env.SHOPKART_DB_PATH ?? '../shopkart-app/data/shopkart.db'),

  /** Shared password of the seeded test users (never committed, comes from .env / Jenkins credentials) */
  get password(): string {
    return required('SHOPKART_PASSWORD');
  },

  /** Build number of the app, detected from /api/health in global-setup.ts */
  get buildUnderTest(): string {
    return process.env.SHOPKART_BUILD_UNDER_TEST ?? '0.0.0';
  },
};

/** Where auth.setup.ts saves each role's logged-in browser state */
export const authFile = {
  agent: path.join(projectRoot, '.auth', 'agent.json'),
  supervisor: path.join(projectRoot, '.auth', 'supervisor.json'),
  viewer: path.join(projectRoot, '.auth', 'viewer.json'),
};
