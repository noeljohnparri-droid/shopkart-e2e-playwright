# SKQA-202 · Refunds API client + refund API tests

**Type:** Story · **Epic:** SKQA-200 · **Sprint:** 2 · **Points:** 8

## Story
Release 1.3.0 added idempotency, duplicate protection and the approval threshold to the refund API. None of it is tested.

## Part 1: framework
- [ ] Create `src/api/RefundsApi.ts`: `create(orderNumber, body, { idempotencyKey? })`, `get(refundNumber)`, `list(status?)`, `approve(refundNumber, note?)`, `reject(refundNumber, note?)`. Model it on `OrdersApi`.
- [ ] Add `refunds: RefundsApi` to the `ApiClient` interface in `src/fixtures/index.ts`, and a new **`supervisorApi`** fixture.

## Part 2: `tests/api/refunds.api.spec.ts`
- [ ] REF-03/04 (data-driven): amount 0, negative, `"abc"`, 3 decimals, missing reason, unknown reason → 400 `VALIDATION_ERROR` naming the bad field.
- [ ] REF-01: refund on a SHIPPED order → 422 `REFUND_NOT_ALLOWED`.
- [ ] REF-02: ORD-100005 → 422 `RETURN_WINDOW_EXPIRED`.
- [ ] REF-07: 1999.01 on a 1999 order → 422 `AMOUNT_EXCEEDS_REFUNDABLE`.
- [ ] REF-08: refunding 999 then the remaining 1000 → types PARTIAL then FULL.
- [ ] REF-10: same `Idempotency-Key` twice → 201 then **200**, header `idempotent-replayed: true`, same refund number, and **one** row in the DB.
- [ ] REF-10: reusing a key on another order → 422 `IDEMPOTENCY_KEY_REUSED`.
- [ ] REF-09: the same amount + reason twice in a row → 201 then **409** `DUPLICATE_REFUND`, and one row in the DB.
- [ ] REF-11: exactly ₹5,000 → PENDING; ₹5,000.01 → PENDING_APPROVAL.
- [ ] REF-12: agent approve → 403; supervisor approve → 200 (status PENDING); approving again → 409 `INVALID_REFUND_STATE`.
- [ ] REF-12: reject without a note → 400; with a note → REJECTED, `decisionNote` and `approvedBy` set.

## Hints
- `import { randomUUID } from 'node:crypto'` makes idempotency keys.
- Response headers come from `response.headers()`. The keys are lower-case.
- `dataFactory.createHighValueDeliveredOrder()` gives a ₹12,499 delivered order for approval tests.
