## Ticket
SKQA-___  <!-- e.g. SKQA-104 Migrate cancellation tests -->

## What changed
-

## Business rules covered
<!-- e.g. CAN-01, CAN-02, CAN-05 -->

## How I tested
- [ ] `npm run typecheck` passes
- [ ] `npx playwright test <my spec files>` passes 3 times in a row
- [ ] Ran the full suite once: `npx playwright test`

## Checklist
- [ ] No `waitForTimeout` / hard waits
- [ ] Locators use `getByRole` / `getByTestId` / `getByLabel` (no positional XPath)
- [ ] New locators live in a page object, not in the spec
- [ ] Each test creates its own data (or only reads seeded data)
- [ ] Test titles start with the rule ID; tagged `@regression` (and `@smoke` if critical)
- [ ] Any `knownBug()` links to a real GitHub issue
- [ ] Legacy test marked as migrated (if this is a migration ticket)
