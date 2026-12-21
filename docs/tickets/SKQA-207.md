# SKQA-207 · Refundable amount and double-submit protection

**Type:** Story · **Epic:** SKQA-200 · **Sprint:** 3 · **Points:** 5

## Rules
- **REF-05/06:** Refundable = total − (processed + in-progress refunds), shown correctly in the UI and API **at all times**, including while a refund is in progress.
- **REF-09:** double-clicking Submit must never create two refunds.

## Acceptance criteria
`tests/ui/refunds/refundable-amount.spec.ts`
- [ ] REF-05/06: with a refund still in progress, the refundable amount is the same in **UI = API = DB**.
- [ ] REF-09: double-clicking "Submit refund" leaves exactly **one** refund in the DB and one row on the page.

## Hints: make the test deterministic
- A normal refund is PENDING for only about 3 seconds, so a check "while it is pending" would be timing-dependent (flaky).
  Which kind of refund stays in progress until someone acts? (Look at REF-11.)
- Create that refund through the API (`agentApi.refunds.create`), then check DB → UI → API.
- `locator.dblclick()` double-clicks. Afterwards, wait for the network to settle (`page.waitForLoadState('networkidle')`), then count rows in the **DB**. Don't trust the UI alone.
