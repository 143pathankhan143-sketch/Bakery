const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

/** Format an amount in Indian Rupees (₹1,234.56). */
export function formatINR(n: number): string {
  return inr.format(n)
}
