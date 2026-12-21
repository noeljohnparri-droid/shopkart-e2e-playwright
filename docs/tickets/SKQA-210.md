# SKQA-210 · Retest defects on build 1.4.0 and close them

**Type:** Task · **Epic:** SKQA-200 · **Sprint:** 3 · **Points:** 2

## Background
The developers have shipped **build 1.4.0** with fixes for the defects QA logged.

## Steps / acceptance criteria
- [ ] Stop the app and start the fix build: `npm run start:fixed` (the banner shows **build 1.4.0**).
- [ ] Run the **full** suite. Every test that had `knownBug(…, '1.4.0')` now runs as a normal test.
- [ ] For each defect: if its tests pass, comment on the GitHub Issue "Retested on build 1.4.0: passed" plus a screenshot of the report, then **close** it. If they fail, **reopen** the issue with the new evidence.
- [ ] Run the full suite again on 1.3.0 to confirm nothing else regressed. Known bugs should show as *expected to fail*.
- [ ] Update the defect log table in `SPRINT_BOARD.md`.
- [ ] (Optional) Once every defect is closed, remove the `knownBug()` lines in a small PR. In real life 1.3.0 is retired.

## Interview angle
This is the "retest and regression after a fix" part of the bug life cycle: New → Assigned → Fixed → **Retest → Closed / Reopened**.
