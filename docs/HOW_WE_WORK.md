# How we work: ShopKart QA Automation

This is the team's working agreement. Follow it for every ticket; it's how the job runs day to day.

**Tools at ShopKart → what you use here**

| At work | Here |
|---|---|
| Jira board + tickets | `docs/SPRINT_BOARD.md` + `docs/tickets/SKQA-*.md` |
| Jira bugs | **GitHub Issues** using the *Defect* template |
| Bitbucket / GitHub PRs | GitHub Pull Requests using the PR template |
| Jenkins | `Jenkinsfile` (SKQA-107) + running locally |
| Daily stand-up | A 3-line note you write each morning (template below) |

---

## 1. Your day

| When | What |
|---|---|
| **10:00 Stand-up** (15 min) | Answer the 3 questions below. Mention blockers and bugs found. |
| **Morning** | Pull latest `main`, start the app, run the smoke suite to check the environment is healthy. |
| **Day** | Work on **one** ticket at a time, on its own branch. |
| **Before you finish** | Push your branch, open or update the PR, move the ticket on the board. |

### Stand-up template
```
Yesterday: finished SKQA-104 (cancellation tests migrated, PR #6 open)
Today:     starting SKQA-105 refund migration
Blockers:  none. FYI: logged defect #3 (500 on unknown order)
```

### Morning health check
```bat
cd C:\Projects\shopkart-app
npm start                         (leave this window open)

cd C:\Projects\shopkart-e2e-playwright
git checkout main
git pull
npx playwright test --grep @smoke
```

## 2. Working on a ticket (Git flow)

1. **Read the ticket** in `docs/tickets/`, plus the business rules it mentions in `shopkart-app/docs/BUSINESS_RULES.md`.
2. **Create a branch** from `main`:
   ```bat
   git checkout main
   git pull
   git checkout -b feature/SKQA-104-cancellation-tests
   ```
   Naming: `feature/SKQA-<n>-<short-name>` for tests, `fix/SKQA-<n>-<short-name>` for fixing a broken test.
3. **Write the tests.** Run just your file while you work:
   ```bat
   npx playwright test tests/ui/cancellation/cancel-order.spec.ts --headed
   ```
4. **Commit small and often.** Start the message with the ticket key:
   ```bat
   git add .
   git commit -m "SKQA-104: add CAN-01 cancel placed order test"
   ```
5. **Check before pushing:**
   ```bat
   npm run typecheck
   npx playwright test tests/ui/cancellation --repeat-each=3
   ```
6. **Push and open a PR:**
   ```bat
   git push -u origin feature/SKQA-104-cancellation-tests
   ```
   On GitHub click **Compare & pull request**, fill in the template, and create it.
7. **Review:** read your own diff on GitHub as if someone else wrote it, and tick the checklist. (At work a teammate reviews; here you self-review, or ask Claude to review the PR.)
8. **Merge** with **Squash and merge**, then delete the branch. Back on your PC:
   ```bat
   git checkout main
   git pull
   ```
9. Update the ticket status in `docs/SPRINT_BOARD.md` in your next PR.

## 3. When a test fails

Work out **whose bug it is** before doing anything else:

```
Test fails
  ├─ Open the trace:  npx playwright show-trace test-results/<test>/trace.zip
  ├─ Is the TEST wrong? (bad locator, wrong expected value, timing)  → fix the test, same PR
  └─ Is the APP wrong? (behaviour breaks a rule in BUSINESS_RULES.md) → it's a DEFECT:
        1. Reproduce it by hand (UI, or curl/Postman for API)
        2. Log a GitHub Issue → New issue → "Defect" template
             Title:  [DEFECT] Refunds: double-click on Submit creates two refunds
             Include build, rule ID, steps, expected vs actual, and the trace/screenshot
        3. Keep the test. Mark it as a known defect with the issue number:
             knownBug('#1 Double-click on Submit refund creates a duplicate refund', '1.4.0');
        4. Mention it at stand-up
```

**Severity vs priority** (you'll be asked this in interviews):
- **Severity** = how bad the impact is. Duplicate refund = *Critical* (money lost).
- **Priority** = how soon it must be fixed. A typo on the login page = low severity, but it may be high priority before a demo.

### What `knownBug()` does
- On builds **before** the fix version, the test is *expected to fail*. The suite stays green, and the report shows it as a known failure.
- When the developers deploy the fix build (**1.4.0**, run with `npm run start:fixed`), the same test runs normally. **If it passes, the fix is verified.** Close the issue with a comment: "Retested on 1.4.0, passed. Run: <link or screenshot>".
- If the test **unexpectedly passes** on the old build, Playwright flags it. Check whether something changed.

Never use `knownBug()` to hide a test you haven't investigated. Every call must name a real issue number.

## 4. Definition of Done (every ticket)

- [ ] All acceptance criteria in the ticket are covered.
- [ ] Test titles start with the business rule ID, e.g. `CAN-02: cancel is blocked once the order is SHIPPED`.
- [ ] Tagged `@regression`; the most important one or two per feature also `@smoke`.
- [ ] No hard waits (`page.waitForTimeout`). Use web-first assertions (`await expect(locator).toHaveText(...)`).
- [ ] Locators live in page objects and use `getByRole` / `getByTestId` / `getByLabel`.
- [ ] Each test creates its own data with `dataFactory`, or only *reads* seeded orders.
- [ ] `npm run typecheck` passes; the tests pass 3 runs in a row (`--repeat-each=3`).
- [ ] Defects found are logged as GitHub Issues and linked with `knownBug()`.
- [ ] PR opened with the template filled in, then merged.

## 5. Useful commands

| Goal | Command |
|---|---|
| Everything | `npx playwright test` |
| Smoke only | `npx playwright test --grep @smoke` |
| API tests only | `npx playwright test --project=api` |
| One file, with a visible browser | `npx playwright test tests/ui/auth/login.spec.ts --headed` |
| Step through a test | `npx playwright test tests/ui/auth/login.spec.ts --debug` |
| UI mode (best for writing tests) | `npx playwright test --ui` |
| Record locators by clicking | `npx playwright codegen http://localhost:3000` |
| Open the last HTML report | `npx playwright show-report` |
| Open a trace | `npx playwright show-trace test-results/<folder>/trace.zip` |
| Flakiness check | `npx playwright test <file> --repeat-each=5` |
