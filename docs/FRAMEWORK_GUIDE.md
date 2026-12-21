# Framework guide

How this framework is built and why. Read this before your first ticket. It's also your answer to *"Walk me through your framework"*.

## Layers

```
tests/                         WHAT we test: specs, named by business rule ID
 ├─ auth.setup.ts              logs in once per role → .auth/*.json (storageState)
 ├─ ui/                        browser tests (project "chromium")
 └─ api/                       HTTP-only tests (project "api", no browser)
        │ use fixtures from
        ▼
src/fixtures/index.ts          test.extend(): hands each test ready-made page objects, API clients, data factory, DB
        │ built from
        ▼
src/pages/   Page objects      locators + user actions per screen (BasePage, LoginPage, OrdersPage, …)
src/api/     API clients       one class per resource, returns raw APIResponse (+ TestDataFactory)
src/db/      DB helper         read-only SQLite queries to verify what was stored
src/data/    Test data         seeded users/orders, products, thresholds
src/utils/   Helpers           formatINR(), knownBug()
src/config/  Env config        reads .env / environment variables
global-setup.ts                health check → detect build → reset test data (once per run)
playwright.config.ts           projects, retries, reporters, trace/video, baseURL
```

## Design decisions (and the problem each one solves)

| Decision | Why |
|---|---|
| **Page Object Model with `readonly Locator` properties** | Locators live in one place. Playwright locators are lazy, so there are no stale elements (the legacy suite needed a retry loop for those). |
| **Fixtures instead of BaseTest inheritance** | A test asks only for what it needs (`async ({ orderDetailsPage, dataFactory, db }) => …`). Setup and teardown live in the fixture. No `@BeforeMethod` boilerplate or `ThreadLocal`. |
| **Log in once, reuse `storageState`** | `auth.setup.ts` logs in as agent, supervisor and viewer and saves the cookies. UI tests start logged in. Saves ~3 s per test compared with the legacy suite. |
| **Each test creates its own data** (`TestDataFactory` via API) | Tests don't depend on each other or on run order, so `fullyParallel: true` works. The legacy suite had to run one test at a time. |
| **API layer returns raw `APIResponse`** | The same client serves happy-path tests (assert 200 + body) and negative tests (assert 400/403/409/422 + error code). |
| **Read-only DB helper** (`node:sqlite`) | Verifies that data was stored correctly: refunds, status history, audit log. It can't change data by accident. No extra driver package needed. |
| **Web-first assertions only** (`await expect(locator).toHaveText()`) | They retry until the timeout, so no `sleep`. A refund going PENDING → PROCESSED is just `toHaveText('PROCESSED', { timeout: 15_000 })`. |
| **`global-setup.ts` resets data and detects the build** | Every run starts from the same seed. The build number drives `knownBug()`. |
| **`knownBug(issue, fixedIn)`** | A test that found a logged defect stays in the suite, *expected to fail*, until the fix build. On the fix build it becomes the retest automatically. |
| **Projects: `setup` → `chromium`, and `api`** | Login runs first (project dependency); API tests don't launch a browser. Adding Firefox is one block in the config. |
| **Tags (`@smoke`, `@regression`) in the test options** | `--grep @smoke` replaces TestNG groups + XML suite files. |
| **CI settings via `process.env.CI`** | Locally: no retries, keep traces of failures. In Jenkins: 2 workers, 1 retry, trace on first retry, JUnit + HTML reports. |
| **Secrets from `.env` / Jenkins credentials** | No password in the repo (the legacy suite had one in `config.properties`). |

## How a UI test runs (step by step)

1. `global-setup.ts`: is the app up? Store the build, then reset the data.
2. Project `setup` runs `auth.setup.ts`, which writes `.auth/agent.json` and the others.
3. Project `chromium` starts each test in a **new browser context** loaded with `.auth/agent.json`.
4. The test asks for fixtures (e.g. `dataFactory`, `orderDetailsPage`). Playwright builds them.
5. `dataFactory.createOrder({ status: 'DELIVERED' })` makes a fresh order through the API.
6. The test drives the UI through the page object and asserts with `expect`.
7. On failure the trace, screenshot and video are kept in `test-results/`.

## Debugging a failure

1. `npx playwright show-report` → click the failed test.
2. Open the **trace**: a timeline of every action with DOM snapshots before and after, the network calls with request and response bodies, and console logs.
3. Re-run just that test headed or with `--debug`.
4. Decide: test bug or app bug? (see HOW_WE_WORK §3)

## "Walk me through your framework": a 60-second answer

> "It's Playwright with TypeScript, structured in layers. Specs sit on top and are named by business-rule ID, like CAN-02. Below them, custom fixtures inject page objects, API clients, a test-data factory and a read-only DB helper, so each test asks only for what it needs.
> We log in once per role in a setup project and reuse the storage state, and each test creates its own orders through the API. That's what let us run fully parallel; the old Selenium suite had to run sequentially on shared data.
> Assertions are web-first, so there are no sleeps. The flaky Selenium test that waited 3 seconds for the refund gateway became one auto-retrying `toHaveText('PROCESSED')`.
> Besides UI, we have an API project using APIRequestContext for things like idempotency and duplicate refunds, plus SQL checks on the refunds and audit tables.
> In Jenkins it runs nightly with retries and traces on first retry, publishing JUnit and the HTML report. Migrating and adding that coverage is how we caught five defects in release 1.3.0 that the old suite missed, including a double refund on double-click."
