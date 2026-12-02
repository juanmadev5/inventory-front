const CENTS_PER_UNIT = 100;

/**
 * Computed in integer cents so a decimal unit amount (e.g. 0.1) never accumulates
 * floating-point drift across lines.
 */
export function lineSubtotal(quantity: number, unitAmount: number): number {
  return (Math.round(unitAmount * CENTS_PER_UNIT) * quantity) / CENTS_PER_UNIT;
}

export function linesTotal(lines: { quantity: number; unitAmount: number }[]): number {
  const totalCents = lines.reduce(
    (runningTotalCents, line) =>
      runningTotalCents + Math.round(line.unitAmount * CENTS_PER_UNIT) * line.quantity,
    0,
  );
  return totalCents / CENTS_PER_UNIT;
}

export function remainingQuantity(quantityOrdered: number, quantityFulfilled: number): number {
  return Math.max(quantityOrdered - quantityFulfilled, 0);
}
