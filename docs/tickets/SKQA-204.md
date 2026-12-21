# SKQA-204 · Supervisor approval flow (UI, browser dialogs)

**Type:** Story · **Epic:** SKQA-200 · **Sprint:** 3 · **Points:** 5

## Rules
REF-11 (refunds > ₹5,000 wait for approval) and REF-12 (supervisor approves or rejects; rejecting needs a note).
The Approvals page uses the browser's built-in **`confirm()`** (Approve) and **`prompt()`** (Reject) dialogs. The legacy suite never automated these.

## Acceptance criteria
`tests/ui/refunds/approvals.spec.ts`, **logged in as the supervisor**
- [ ] REF-12: approve a ₹12,499 refund → toast "Refund … approved" → row disappears → the refund becomes PROCESSED (poll the API) and `approvedBy` = supervisor.
- [ ] REF-12: reject a refund with the note "No proof of wrong item" → toast → on the order page the refund is REJECTED and shows the note.
- [ ] REF-11: a new ₹5,500 refund appears in the queue with its order number and requester, and the menu badge shows a number.

## Technical notes
- Create `src/pages/ApprovalsPage.ts` + an `approvalsPage` fixture.
- Switch user for a file with `test.use({ storageState: authFile.supervisor })`. `auth.setup.ts` already saves it.
- Handle dialogs **before** the click that opens them: `page.once('dialog', d => d.accept())`. For prompts, `d.accept('my note')`.
- Create the refunds with `agentApi` (the agent requests, the supervisor decides).
- Other tests run in parallel and also create approvals, so never assert an exact total count.
