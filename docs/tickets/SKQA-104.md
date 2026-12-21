# SKQA-104 · Migrate cancellation and order-details tests

**Type:** Story · **Epic:** SKQA-100 · **Sprint:** 2 · **Points:** 5
**Legacy source:** `CancelOrderTest.java` (TC_CAN_01..03), `OrderDetailsTest.java` (TC_ORD_01)

## Story
As the QA team, we want the cancellation tests in Playwright **without hard waits**, so that TC_CAN_03 stops failing on the QA server.

## Acceptance criteria
`tests/ui/cancellation/cancel-order.spec.ts`
- [ ] CAN-01: cancel a PLACED card order → dialog shows the refund amount → toast "Order … has been cancelled" → status CANCELLED → Cancel button disabled.
- [ ] CAN-02: on a SHIPPED order the Cancel button is disabled and its tooltip (the `title` of `#cancel-wrapper`) says "Order cannot be cancelled once it is SHIPPED".
- [ ] CAN-05 / REF-13: after cancelling, the refund row goes PENDING → PROCESSED and payment status becomes REFUNDED, **with no sleep and no page reload**.
- [ ] CAN-04: confirming without a reason shows "Please select a reason" and does not cancel.
- [ ] "Keep order" closes the dialog and the order stays PLACED.

`tests/ui/orders/order-details.spec.ts`
- [ ] ORD-05: hover "More actions" → "Advance Fulfilment Status" moves PACKED → SHIPPED, the toast says so, and the timeline's last entry is SHIPPED (ORD-06).
- [ ] ORD-04: opening `/orders/ORD-999999` shows "Order ORD-999999 was not found."

## Technical notes
- **Extend** `src/pages/OrderDetailsPage.ts`: cancel button, tooltip wrapper, payment status, refund rows, timeline, more-actions menu, toast (in `BasePage`).
- **Create** `src/pages/components/CancelOrderDialog.ts`, a small page object for the `<dialog data-testid="cancel-dialog">`. Scope its locators to the dialog root (`root.getByRole('button', { name: 'Yes, cancel order' })`).
- Every test creates its own order with `dataFactory` (the legacy tests shared ORD-100001 and ORD-100004).
- Use `locator.hover()` instead of Selenium's `Actions.moveToElement()`.
- In the legacy repo, add `enabled = false` and a comment `// Migrated to Playwright: cancel-order.spec.ts (SKQA-104)` to the migrated `@Test` methods. Commit that in the legacy repo.
