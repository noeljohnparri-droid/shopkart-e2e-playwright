# ShopKart E2E: Playwright + TypeScript

End-to-end **UI**, **API** and **database** tests for the **ShopKart Support Console** (order cancellation and refund management).
This suite replaces the legacy Selenium/Java suite (`shopkart-selenium-legacy`) under epic **SKQA-100**.

| | |
|---|---|
| Stack | Playwright Test 1.66 · TypeScript · Node.js 22 |
| Patterns | Page Object Model · custom fixtures · API client layer · test-data factory · read-only SQL checks |
| Runs | Parallel, tagged `@smoke` / `@regression`, UI + API projects |
| Reports | HTML report · Trace Viewer · JUnit XML (Jenkins) |
| CI | Jenkins pipeline (`Jenkinsfile`, ticket SKQA-107) |

**Docs:** [Framework guide](docs/FRAMEWORK_GUIDE.md) · [How we work](docs/HOW_WE_WORK.md) · [Sprint board](docs/SPRINT_BOARD.md) · [Tickets](docs/tickets/)

---

## Quick start (Windows)

You need **Node.js 22.13+** and the **shopkart-app** repo running, with both folders side by side:

```
C:\Projects\shopkart-app
C:\Projects\shopkart-e2e-playwright
```

**1. Start the app** (window 1, leave it open)
```bat
cd C:\Projects\shopkart-app
npm start
```

**2. Set up this project** (window 2, Command Prompt)
```bat
cd C:\Projects\shopkart-e2e-playwright
npm install
npx playwright install chromium
copy .env.example .env
notepad .env
```
In Notepad set `SHOPKART_PASSWORD=Password@123`, then save and close.

**3. Run the tests**
```bat
npx playwright test
npx playwright show-report
```

## Commands

| What | Command |
|---|---|
| All tests | `npx playwright test` |
| Smoke | `npm run test:smoke` |
| API only | `npm run test:api` |
| UI only | `npm run test:ui` |
| Watch it run | `npm run test:headed` |
| Interactive UI mode | `npx playwright test --ui` |
| Type check | `npm run typecheck` |
| Last report | `npm run report` |

## Structure

```
├── playwright.config.ts        projects (setup → chromium, api), parallel, retries, reporters
├── global-setup.ts             health check, detect build, reset test data
├── src/
│   ├── config/env.ts           .env / environment variables
│   ├── fixtures/index.ts       custom fixtures: page objects, API clients, dataFactory, db
│   ├── pages/                  page objects (+ components/ for dialogs)
│   ├── api/                    API clients, response types, TestDataFactory
│   ├── db/ShopKartDb.ts        read-only SQLite verification queries
│   ├── data/                   seeded users and orders, products
│   └── utils/                  formatINR(), knownBug()
├── tests/
│   ├── auth.setup.ts           logs in once per role → .auth/*.json
│   ├── ui/                     browser tests by feature
│   └── api/                    API + DB tests
├── docs/                       framework guide, way of working, sprint board, tickets
└── .github/                    defect (issue) template, pull request template
```

## Push to GitHub (first time)

Create an empty repo `shopkart-e2e-playwright` on GitHub (nothing ticked), then:

```bat
git init
git add .
git commit -m "SKQA-101..103: Playwright framework skeleton, login and search migrated"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/shopkart-e2e-playwright.git
git push -u origin main
```

`.env`, `.auth/`, `test-results/` and `playwright-report/` are git-ignored on purpose.
