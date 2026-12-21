# SKQA-105 · Migrate refund tests

**Type:** Story · **Epic:** SKQA-100 · **Sprint:** 2 · **Points:** 5
**Legacy source:** `RefundTest.java` (TC_REF_01..03)

## Acceptance criteria
`tests/ui/refunds/partial-refund.spec.ts`
- [ ] REF-05 / REF-13: refund ₹500 on a fresh delivered order (₹1,999) → dialog shows "Refundable amount: ₹1,999.00" → toast → refund PROCESSED → order PARTIALLY REFUNDED → Refundable ₹1,499.00. **Also check the DB**: one refund row, amount 500, type PARTIAL, status PROCESSED.
- [ ] REF-07: ₹5,000 on a ₹1,999 order shows the error and the field message "Maximum refundable amount is 1999.00", and no refund row is created.
- [ ] REF-02: on ORD-100005 (delivered 45 days ago) Issue Refund is disabled, with the tooltip "Refund window of 30 days has expired".
- [ ] REF-08: ticking "Refund full remaining amount" fills 1999 and disables the amount field.
- [ ] REF-03/04: submitting an empty form shows "Please enter an amount" and "Please select a reason".
- [ ] REF-13: a refund on ORD-100008 (expired card) ends **FAILED** with a CARD_EXPIRED reason, and the order stays DELIVERED.

## Technical notes
- Create `src/pages/components/RefundDialog.ts` (same pattern as the cancel dialog). Add `fieldError('amount' | 'reason')`.
- Use `formatINR()` from `src/utils/money.ts` to build expected amounts. Don't hard-code "₹1,499.00".
- `db.getRefunds(orderNumber)` is ready in `ShopKartDb`.
- ORD-100008 is **shared** seeded data. If this test runs in parallel with itself, identical refunds would collide with duplicate protection (REF-09). Make the amount unique, and find *your* refund row by the refund number shown in the toast.
- Mark the legacy tests as migrated (see SKQA-104).
