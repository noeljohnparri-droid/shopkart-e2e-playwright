# SKQA-201 · API tests: orders and cancellation

**Type:** Story · **Epic:** SKQA-200 · **Sprint:** 2 · **Points:** 5

## Story
As the QA team, we want the order and cancellation rules tested at API level, so that most rule checks run in milliseconds without a browser, and UI tests can focus on what the user sees.

## Acceptance criteria
**`tests/api/orders.api.spec.ts`**
- [ ] ORD-01: `GET /api/orders` returns 10 orders and correct pagination (`totalPages` = ceil(totalItems / 10)).
- [ ] ORD-03: `?status=SHIPPED` returns only SHIPPED orders.
- [ ] ORD-01: `GET /api/orders/ORD-100003` returns the right items, total, status history and `actions`.
- [ ] ORD-04: an unknown order returns **404** with code `ORDER_NOT_FOUND`.
- [ ] ORD-05: advance moves PLACED → PACKED → SHIPPED → DELIVERED, and a DELIVERED order can't be advanced (422).
- [ ] NEW-01..03: creating an order with bad data returns 400 with a `details` entry for each bad field.

**`tests/api/cancel.api.spec.ts`**
- [ ] CAN-01: PLACED and PACKED prepaid orders can be cancelled (200, status CANCELLED, payment REFUND_INITIATED).
- [ ] CAN-02: SHIPPED and DELIVERED orders return 422 `CANCELLATION_NOT_ALLOWED`.
- [ ] CAN-03: cancelling ORD-100009 (already cancelled) returns 409.
- [ ] CAN-04: missing or unknown reason returns 400.
- [ ] CAN-05: the cancellation refund is the full total, starts PENDING, and becomes PROCESSED.
- [ ] CAN-07: a cancellation refund above ₹5,000 is PENDING, not PENDING_APPROVAL.

## Hints
- Use the `agentApi` and `dataFactory` fixtures. Look at how `dataFactory.createOrder({ status: 'PACKED', paymentMethod: 'UPI' })` works.
- `OrdersApi` methods return the raw response: `expect(response.status()).toBe(422)`, then `await response.json()`.
- **Data-driven tests:** loop over an array *outside* the test to generate one test per value (`for (const status of ['PLACED', 'PACKED'])`).
- For "eventually PROCESSED" use `await expect.poll(async () => …, { timeout: 15_000 }).toBe('PROCESSED')`. Never a sleep.
- `GET /api/refunds/{refundNumber}` exists (see `shopkart-app/docs/API.md`), but there's no client for it yet. For now, poll `agentApi.orders.get()` and read `refunds[0].status`. (SKQA-202 adds a RefundsApi.)
- Expect at least one test here to fail because of the app. Log it.
