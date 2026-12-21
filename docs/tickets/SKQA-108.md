# SKQA-108 · Decommission the Selenium suite

**Type:** Task · **Epic:** SKQA-100 · **Sprint:** 3 · **Points:** 1

## Acceptance criteria
- [ ] Every legacy test is marked migrated (`enabled = false` + a comment naming the Playwright spec).
- [ ] The legacy README states "**Archived**: replaced by shopkart-e2e-playwright", with a link.
- [ ] The legacy `Jenkinsfile` cron trigger is commented out, with a note.
- [ ] On GitHub: legacy repo → **Settings → General → Danger Zone → Archive this repository**.
- [ ] Write 5 lines in `docs/RETRO.md`: what the migration improved (runtime, flakiness, defects found, coverage), using real numbers from your runs.
