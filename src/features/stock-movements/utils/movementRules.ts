import { Role } from '../../../shared/types/role';
import { StockMovementType } from '../types/stockMovement';

const INBOUND_MOVEMENT_TYPES: ReadonlySet<StockMovementType> = new Set([
  StockMovementType.Receipt,
  StockMovementType.TransferIn,
  StockMovementType.AdjustmentIncrease,
]);

const ADJUSTMENT_MOVEMENT_TYPES: ReadonlySet<StockMovementType> = new Set([
  StockMovementType.AdjustmentIncrease,
  StockMovementType.AdjustmentDecrease,
]);

/** Every type has a fixed, implicit sign - `quantity` itself is always positive. */
export function signedQuantity(type: StockMovementType, quantity: number): number {
  return INBOUND_MOVEMENT_TYPES.has(type) ? quantity : -quantity;
}

/**
 * A bare adjustment (no order or count behind it) needs ADMIN; every other single
 * movement is STAFF - per 06-roles-and-permissions' permission matrix.
 */
export function requiredRoleForMovementType(type: StockMovementType): Role {
  return ADJUSTMENT_MOVEMENT_TYPES.has(type) ? Role.Admin : Role.Staff;
}
