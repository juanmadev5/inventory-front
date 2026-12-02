/** A union of string literals, not a TS `enum` - see shared/types/role.ts for why. */
export const StockMovementType = {
  Receipt: 'RECEIPT',
  Shipment: 'SHIPMENT',
  TransferIn: 'TRANSFER_IN',
  TransferOut: 'TRANSFER_OUT',
  AdjustmentIncrease: 'ADJUSTMENT_INCREASE',
  AdjustmentDecrease: 'ADJUSTMENT_DECREASE',
} as const;

export type StockMovementType = (typeof StockMovementType)[keyof typeof StockMovementType];

export const STOCK_MOVEMENT_TYPE_LABELS: Record<StockMovementType, string> = {
  [StockMovementType.Receipt]: 'Recepción',
  [StockMovementType.Shipment]: 'Despacho',
  [StockMovementType.TransferIn]: 'Transferencia (entrada)',
  [StockMovementType.TransferOut]: 'Transferencia (salida)',
  [StockMovementType.AdjustmentIncrease]: 'Ajuste (aumento)',
  [StockMovementType.AdjustmentDecrease]: 'Ajuste (disminución)',
};

/** The subset POST /stock-movements accepts - transfers go through their own endpoint. */
export type SingleMovementType = Exclude<
  StockMovementType,
  typeof StockMovementType.TransferIn | typeof StockMovementType.TransferOut
>;

export const SINGLE_MOVEMENT_TYPES: SingleMovementType[] = [
  StockMovementType.Receipt,
  StockMovementType.Shipment,
  StockMovementType.AdjustmentIncrease,
  StockMovementType.AdjustmentDecrease,
];

export interface StockMovement {
  id: string;
  productId: string;
  warehouseId: string;
  type: StockMovementType;
  quantity: number;
  occurredAt: string;
  reference: string | null;
  relatedMovementId: string | null;
}

export interface CreateStockMovementInput {
  productId: string;
  warehouseId: string;
  type: SingleMovementType;
  quantity: number;
  reference?: string;
  occurredAt?: string;
}

export interface CreateStockTransferInput {
  productId: string;
  sourceWarehouseId: string;
  destinationWarehouseId: string;
  quantity: number;
  reference?: string;
  occurredAt?: string;
}

export interface StockTransfer {
  outboundMovement: StockMovement;
  inboundMovement: StockMovement;
}

export interface StockMovementListFilters {
  productId?: string;
  warehouseId?: string;
  type?: StockMovementType;
  occurredFrom?: string;
  occurredTo?: string;
}
