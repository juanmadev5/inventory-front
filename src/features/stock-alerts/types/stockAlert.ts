export interface ReorderThreshold {
  id: string;
  productId: string;
  warehouseId: string;
  reorderPoint: number;
  reorderQuantity: number;
}

export interface CreateReorderThresholdInput {
  productId: string;
  warehouseId: string;
  reorderPoint: number;
  reorderQuantity: number;
}

export interface UpdateReorderThresholdInput {
  reorderPoint: number;
  reorderQuantity: number;
}

export interface ReorderThresholdListFilters {
  productId?: string;
  warehouseId?: string;
}

/** `id` is the underlying reorder threshold's id. */
export interface StockAlert {
  id: string;
  productId: string;
  warehouseId: string;
  quantityOnHand: number;
  reorderPoint: number;
  reorderQuantity: number;
}

export interface StockAlertListFilters {
  warehouseId?: string;
}
