import type { PageResponse } from '../../../shared/types/pagination';
import type { StockMovementType } from '../../stock-movements/types/stockMovement';

export interface InventoryValuationRow {
  productId: string;
  warehouseId: string;
  categoryId: string;
  quantityOnHand: number;
  unitCost: number | null;
  value: number | null;
}

/**
 * `unitCost` is the product's average purchase-order line cost - null (and counted in
 * `excludedCount`, not `pageTotalValue`) when it never appeared on a purchase order.
 */
export interface InventoryValuationPage extends PageResponse<InventoryValuationRow> {
  pageTotalValue: number;
  excludedCount: number;
}

export interface InventoryValuationFilters {
  warehouseId?: string;
}

export interface StockMovementTypeTotals {
  count: number;
  totalQuantity: number;
}

/** All six movement types are always present. */
export interface StockMovementSummary {
  totalsByType: Record<StockMovementType, StockMovementTypeTotals>;
}

export interface StockMovementSummaryFilters {
  warehouseId?: string;
  productId?: string;
  occurredFrom?: string;
  occurredTo?: string;
}

export interface StockAgingRow {
  productId: string;
  warehouseId: string;
  quantityOnHand: number;
  lastMovementAt: string | null;
  daysSinceLastMovement: number | null;
}

export interface StockAgingFilters {
  warehouseId?: string;
  asOf?: string;
}
