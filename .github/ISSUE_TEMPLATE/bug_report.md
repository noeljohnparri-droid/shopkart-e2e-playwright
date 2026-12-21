---
name: Defect
about: Log a defect found by testing (our stand-in for a Jira Bug)
title: "[DEFECT] <area>: <what is wrong, in one line>"
labels: defect
---

**Build:** 1.3.0  <!-- from the yellow banner or GET /api/health -->
**Environment:** local QA (http://localhost:3000)
**Severity:** Critical / Major / Minor / Trivial  <!-- impact on the business -->
**Priority:** P1 / P2 / P3  <!-- how soon it must be fixed -->
**Business rule broken:** e.g. REF-09  <!-- from shopkart-app/docs/BUSINESS_RULES.md -->
**Found by test:** e.g. `tests/api/refunds.api.spec.ts` › "REF-09: identical refund within 60 seconds is rejected"

### Steps to reproduce
1. Log in as agent@shopkart.com
2. …
3. …

### Expected result
<!-- quote the business rule -->

### Actual result
<!-- what happened: status code, message, screenshot -->

### Evidence
<!-- drag in a screenshot, the Playwright trace.zip, API request/response, or SQL query + result -->

### Notes
<!-- workaround, frequency (always / sometimes), anything else the developer needs -->
