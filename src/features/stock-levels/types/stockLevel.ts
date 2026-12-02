export interface StockLevel {
  id: string;
  productId: string;
  warehouseId: string;
  quantityOnHand: number;
  quantityReserved: number;
}

export interface StockLevelListFilters {
  productId?: string;
  warehouseId?: string;
}
