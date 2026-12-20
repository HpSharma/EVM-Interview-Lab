// Deliberately incomplete training code. Input is already canonical and validated.
// Return the total credited base units for a single asset in this batch.
export function total(events) {
  const credits = new Map()
  for (const row of events) credits.set(row.tx, BigInt(row.units))
  return [...credits.values()].reduce((a,b) => a+b, 0n)
}
