import { test } from '@playwright/test';
import { env } from '../config/env';

function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/**
 * Call at the start of a test that is failing because of a LOGGED defect.
 *
 *   knownBug('#3 Duplicate refund on double-click', '1.4.0');
 *
 * - On builds older than `fixedInBuild` the test is EXPECTED to fail (shown as "expected to fail", suite stays green).
 * - If it unexpectedly passes there, Playwright reports it, which tells you to re-check the bug.
 * - On `fixedInBuild` and later it runs as a normal test: this is your retest of the fix.
 *
 * Never use this to hide a test you haven't investigated. Every call must point to a real issue.
 */
export function knownBug(issue: string, fixedInBuild: string): void {
  test.info().annotations.push({ type: 'issue', description: issue });
  test.fail(
    compareVersions(env.buildUnderTest, fixedInBuild) < 0,
    `Known defect ${issue}. Expected to fail on build ${env.buildUnderTest}, fix due in ${fixedInBuild}`
  );
}
