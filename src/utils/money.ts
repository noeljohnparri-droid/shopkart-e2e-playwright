const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

/** Formats a number the same way the UI does: 1499 -> "₹1,499.00" */
export function formatINR(amount: number): string {
  return inr.format(amount);
}
