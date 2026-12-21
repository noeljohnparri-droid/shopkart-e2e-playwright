# Sprint board: ShopKart QA Automation

**Epics:** SKQA-100 Selenium → Playwright migration · SKQA-200 New coverage for release 1.3.0
**Sprint length:** 2 weeks (10 working days) · **Build in QA:** 1.3.0 · **Fix build:** 1.4.0 (`npm run start:fixed`)
**Background:** `shopkart-selenium-legacy/docs/MIGRATION_NOTES.md` · **Rules:** `shopkart-app/docs/BUSINESS_RULES.md`

Update the **Status** column in your PR when you finish a ticket: `To Do` → `In Progress` → `In Review` → `Done`.

---

## Sprint 1: Framework + first migrations ✅ (done by the team before you joined)

| Key | Ticket | Pts | Status | Delivered |
|---|---|---|---|---|
| SKQA-101 | Framework skeleton | 8 | Done | Config, env, fixtures, `OrdersApi`, `TestDataFactory`, `ShopKartDb`, `knownBug()`, global setup, auth setup, `health.api.spec.ts` |
| SKQA-102 | Migrate login tests (TC_LOGIN_01..03) | 2 | Done | `tests/ui/auth/login.spec.ts`, plus the AUTH-03 redirect test |
| SKQA-103 | Migrate search tests (TC_SEARCH_01..03, TC_ORD_02) | 3 | Done | `tests/ui/orders/search.spec.ts`. Review comment → follow-up SKQA-109 |

**Start here:** run the suite (README → Quick start), read `FRAMEWORK_GUIDE.md`, then read these three specs. Every pattern you need is in them.

## Sprint 2: Migrate the rest + API/DB layers (your sprint)

| # | Key | Ticket | Pts | Status | Depends on |
|---|---|---|---|---|---|
| 1 | [SKQA-109](tickets/SKQA-109.md) | Search: case-insensitive and partial matching | 1 | To Do | — |
| 2 | [SKQA-201](tickets/SKQA-201.md) | API tests: orders and cancellation | 5 | To Do | — |
| 3 | [SKQA-104](tickets/SKQA-104.md) | Migrate cancellation and order-details tests | 5 | To Do | — |
| 4 | [SKQA-105](tickets/SKQA-105.md) | Migrate refund tests | 5 | To Do | SKQA-104 (dialog pattern) |
| 5 | [SKQA-106](tickets/SKQA-106.md) | Migrate create-order tests (data-driven) | 3 | To Do | — |
| 6 | [SKQA-202](tickets/SKQA-202.md) | Refunds API client + refund API tests | 8 | To Do | SKQA-201 |
| 7 | [SKQA-203](tickets/SKQA-203.md) | Data-integrity tests (DB checks) | 3 | To Do | SKQA-202 |

**Sprint goal:** every legacy Selenium test has a Playwright equivalent, and API tests cover orders, cancellation and refunds.

## Sprint 3: Release-1.3.0 coverage, CI, retest, switch-off

| # | Key | Ticket | Pts | Status | Depends on |
|---|---|---|---|---|---|
| 8 | [SKQA-206](tickets/SKQA-206.md) | COD cancellation (API + UI) | 2 | To Do | SKQA-201, SKQA-104 |
| 9 | [SKQA-207](tickets/SKQA-207.md) | Refundable amount and double-submit protection | 5 | To Do | SKQA-202 |
| 10 | [SKQA-204](tickets/SKQA-204.md) | Supervisor approval flow (UI, browser dialogs) | 5 | To Do | SKQA-202 |
| 11 | [SKQA-205](tickets/SKQA-205.md) | Roles and access control (UI + API) | 3 | To Do | SKQA-202 |
| 12 | [SKQA-107](tickets/SKQA-107.md) | Jenkins pipeline for Playwright | 3 | To Do | — |
| 13 | [SKQA-210](tickets/SKQA-210.md) | Retest defects on build 1.4.0 and close them | 2 | To Do | all defects logged |
| 14 | [SKQA-108](tickets/SKQA-108.md) | Decommission the Selenium suite | 1 | To Do | SKQA-107, SKQA-210 |

**Sprint goal:** the 1.3.0 features are covered, defects are logged and retested on 1.4.0, and the nightly Jenkins job runs Playwright.

---

## Defect log (fill in as you find them)

| Issue | Title | Severity | Found by ticket | Status |
|---|---|---|---|---|
| | | | | |

*There are **5 defects** hidden in build 1.3.0. The tickets are written so that each one is found by at least one of them.*

## Suggested daily plan (one ticket ≈ 1 day; bigger ones 2 days)

| Day | Sprint 2 | Day | Sprint 3 |
|---|---|---|---|
| 1 | Set-up, run suite, read docs, **SKQA-109** | 11 | SKQA-206 |
| 2 | SKQA-201 | 12 | SKQA-207 |
| 3 | SKQA-104 | 13 | SKQA-204 |
| 4 | SKQA-104 (finish) + SKQA-105 | 14 | SKQA-205 |
| 5 | SKQA-105 (finish) | 15 | SKQA-107 |
| 6 | SKQA-106 | 16 | SKQA-210 |
| 7–8 | SKQA-202 | 17 | SKQA-108 + sprint demo |
| 9 | SKQA-203 | 18–20 | Buffer: flaky-test hunt, refactoring, interview prep |
| 10 | Sprint review + retro (write 3 lines in `docs/RETRO.md`) | | |
