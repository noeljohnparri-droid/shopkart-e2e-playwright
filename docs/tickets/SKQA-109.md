# SKQA-109 · Search: case-insensitive and partial matching

**Type:** Task (review follow-up) · **Epic:** SKQA-100 · **Sprint:** 2 · **Points:** 1

## Background
Code review comment on SKQA-103: *"Rule ORD-02 says search is case-insensitive and matches partial text. The migrated test only searches the exact upper-case order number, just like the Selenium test did. Please add coverage."*

## Acceptance criteria
- [ ] Searching `ord-100003` (lower case) returns ORD-100003.
- [ ] Searching Kavya's email in UPPER CASE returns her order ORD-100003.
- [ ] Searching part of a name (`Kavya`) returns her order.
- [ ] New file `tests/ui/orders/search-case.spec.ts`, titles start with `ORD-02:`.

## Hints
- Everything you need is already in `OrdersPage` (`search()`, `row()`, `orderLinks`) and `seededOrders.deliveredCard`.
- JavaScript has `toLowerCase()` and `toUpperCase()` on strings.
- If a test fails, **check by hand** in the browser before touching the test. Is it the test or the app?
  If it's the app, follow HOW_WE_WORK §3: log a GitHub Issue, then add `knownBug('#<issue> <title>', '1.4.0')` as the first line of the test.

## Done when
Definition of Done in `docs/HOW_WE_WORK.md` §4 is met.
