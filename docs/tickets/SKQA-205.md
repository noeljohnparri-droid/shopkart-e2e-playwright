# SKQA-205 · Roles and access control (UI + API)

**Type:** Story · **Epic:** SKQA-200 · **Sprint:** 3 · **Points:** 3

## Rules
AUTH-01..05 (see BUSINESS_RULES.md §1).

## Acceptance criteria
`tests/ui/access/roles.spec.ts`
- [ ] AUTH-05: the viewer sees order details but no action buttons and no "Create Order" menu.
- [ ] AUTH-05: the viewer opening `/orders/new` sees "You do not have permission to create orders."
- [ ] AUTH-04: the viewer opening `/approvals` sees the no-access message; the agent has no Approvals menu.
- [ ] AUTH-02: `disabled@shopkart.com` cannot log in, and sees "This account has been disabled. Contact your administrator."

`tests/api/access.api.spec.ts`
- [ ] AUTH-01: wrong password → 401 `INVALID_CREDENTIALS`.
- [ ] AUTH-02: disabled account → 403 `ACCOUNT_DISABLED`.
- [ ] AUTH-03: no token → 401 `UNAUTHORIZED` on list and get.
- [ ] AUTH-04: the viewer can GET an order but cancel / advance / refund / create all return 403 `FORBIDDEN`.

## Hints
- Add a `viewerApi` fixture (same pattern as `supervisorApi`).
- A token-less client is just `new OrdersApi(request)`.
- **Careful:** don't test *logout* with a saved storageState. Logging out deletes that session on the server, which would log out every other test sharing the file. Log in fresh inside that test instead.
