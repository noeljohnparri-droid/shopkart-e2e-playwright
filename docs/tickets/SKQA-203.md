# SKQA-203 · Data-integrity tests (DB checks)

**Type:** Story · **Epic:** SKQA-200 · **Sprint:** 2 · **Points:** 3

## Story
Today QA checks the database by hand in DB Browser after a failure. Automate the checks that matter: is every action stored correctly and audited?

## Acceptance criteria
`tests/api/data-integrity.api.spec.ts`
- [ ] ORD-06 / REF-15: after cancelling a PACKED card order via API with a note, the DB shows:
  `orders` (status CANCELLED, cancel_reason, payment_status REFUND_INITIATED); the **last** `order_status_history` row PACKED → CANCELLED by the agent with the note; and `audit_log` actions exactly `ORDER_CREATED, ORDER_ADVANCED, ORDER_CANCELLED`.
- [ ] REF-13 / REF-15: a full refund becomes PROCESSED in the DB, the order becomes REFUNDED, and the audit log for the refund is `agent:REFUND_REQUESTED` then `system:REFUND_PROCESSED`.
- [ ] REF-05: after two processed refunds (400 and 250.50), `db.getRefundableAmount()` = 1348.50 and equals the API's `refundableAmount`.

## Hints
- `ShopKartDb` already has `getOrder`, `getRefunds`, `getStatusHistory`, `getAuditLog` and `getRefundableAmount`. Read its SQL. It mirrors `shopkart-app/docs/DATABASE.md`.
- The DB is **read-only** from tests on purpose.
- Polling the DB works too: `await expect.poll(() => db.getRefunds(n)[0]?.status, { timeout: 15_000 }).toBe('PROCESSED')`.
- `toMatchObject` checks only the fields you list.
