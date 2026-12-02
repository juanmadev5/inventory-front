/**
 * quantityAvailable is always derived, never stored - see
 * docs/specs/00-domain-overview.md's StockLevel definition.
 */
export function calculateQuantityAvailable(
  quantityOnHand: number,
  quantityReserved: number,
): number {
  return quantityOnHand - quantityReserved;
}
