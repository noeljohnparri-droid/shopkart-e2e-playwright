# SKQA-206 · COD cancellation (API + UI)

**Type:** Story · **Epic:** SKQA-200 · **Sprint:** 3 · **Points:** 2

## Rule
**CAN-06:** cancelling a cash-on-delivery order creates **no refund** (no money was collected). Payment status becomes `VOID`.

## Acceptance criteria
- [ ] `tests/api/cod-cancellation.api.spec.ts`: for PLACED and PACKED COD orders, cancel → status CANCELLED, `refunds` empty, payment `VOID`, and no refund rows in the DB.
- [ ] `tests/ui/cancellation/cod-cancel.spec.ts`: the cancel dialog says "This is a cash-on-delivery order. No payment has been collected." After cancelling: status CANCELLED, payment VOID, no refund rows, Refunded ₹0.00.

## Hints
- `dataFactory.createOrder({ status: 'PACKED', paymentMethod: 'COD' })`
- Think about what the **business impact** would be if this rule were broken. Write it in the issue if you log one.
