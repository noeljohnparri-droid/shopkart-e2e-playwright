# SKQA-107 · Jenkins pipeline for Playwright

**Type:** Task · **Epic:** SKQA-100 · **Sprint:** 3 · **Points:** 3

## Acceptance criteria
- [ ] A `Jenkinsfile` at the repo root with stages: Checkout → Install (`npm ci`, install Chromium) → Type check → Environment health check → Run tests.
- [ ] Parameters: `SUITE` (regression / smoke / api), `BASE_URL`, `SHOPKART_DB_PATH`.
- [ ] Nightly trigger Mon–Fri, 30-minute timeout.
- [ ] `CI=true` is set (so the config uses 2 workers, 1 retry, trace on first retry).
- [ ] The password comes from a Jenkins **credential** (`credentials('shopkart-test-password')`), never from the repo.
- [ ] Post actions publish the JUnit results (`test-results/junit.xml`) and the HTML report (`playwright-report/`), and archive `test-results/**` (traces).
- [ ] Works on both Linux (`sh`) and Windows (`bat`) agents.

## Hints
- Compare with the legacy `Jenkinsfile` in `shopkart-selenium-legacy`. Same shape, different commands.
- **Optional practice:** run Jenkins locally (`java -jar jenkins.war`, or Docker), create a Pipeline job pointing at your GitHub repo, and run it with `SUITE=smoke`. Screenshot the green build for your portfolio.
