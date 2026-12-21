# SKQA-106 · Migrate create-order tests (data-driven)

**Type:** Story · **Epic:** SKQA-100 · **Sprint:** 2 · **Points:** 3
**Legacy source:** `CreateOrderTest.java` (TC_NEW_01, TC_NEW_02)

## Acceptance criteria
`tests/ui/orders/create-order.spec.ts`
- [ ] NEW-01..05: create a UPI order for a **new** customer (unique email) with 2 × Smart Watch → preview shows ₹9,998.00 → lands on the new order page with toast "… created", status PLACED, payment PAID. The DB has the order with total 9998.
- [ ] NEW-04: two item lines (headphones × 1, USB cable × 3) → preview = 1999 + 3 × 349.
- [ ] NEW-01/02: submitting the empty form shows the field errors for email, payment method and product.
- [ ] NEW-03: **one test per invalid quantity**: `0`, `11`, `-1`, `2.5` → "Quantity must be a whole number between 1 and 10".

## Technical notes
- Create `src/pages/CreateOrderPage.ts` and register a `createOrderPage` fixture in `src/fixtures/index.ts`.
- The product and quantity inputs have `aria-label="Product 1"` / `"Quantity 1"` → `page.getByLabel('Product 1', { exact: true })`.
- Field errors are `<div data-error-for="items[0].quantity">`.
- Data-driven = loop outside `test()` (this replaces TestNG's `@DataProvider`).
- `dataFactory.uniqueEmail()` gives a unique email.
