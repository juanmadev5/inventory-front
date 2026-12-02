import type { StatusTone } from '../../../shared/components/StatusBadge';

/** A union of string literals, not a TS `enum` - see shared/types/role.ts for why. */
export const PurchaseOrderStatus = {
  Draft: 'DRAFT',
  Ordered: 'ORDERED',
  Received: 'RECEIVED',
  Cancelled: 'CANCELLED',
} as const;

export type PurchaseOrderStatus = (typeof PurchaseOrderStatus)[keyof typeof PurchaseOrderStatus];

export const PURCHASE_ORDER_STATUS_LABELS: Record<PurchaseOrderStatus, string> = {
  [PurchaseOrderStatus.Draft]: 'Borrador',
  [PurchaseOrderStatus.Ordered]: 'Ordenada',
  [PurchaseOrderStatus.Received]: 'Recibida',
  [PurchaseOrderStatus.Cancelled]: 'Cancelada',
};

export const PURCHASE_ORDER_STATUS_TONES: Record<PurchaseOrderStatus, StatusTone> = {
  [PurchaseOrderStatus.Draft]: 'neutral',
  [PurchaseOrderStatus.Ordered]: 'primary',
  [PurchaseOrderStatus.Received]: 'success',
  [PurchaseOrderStatus.Cancelled]: 'danger',
};

export interface PurchaseOrderLine {
  id: string;
  productId: string;
  quantityOrdered: number;
  quantityReceived: number;
  unitCost: number;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  warehouseId: string;
  status: PurchaseOrderStatus;
  expectedDeliveryDate: string | null;
  lines: PurchaseOrderLine[];
}

export interface CreatePurchaseOrderInput {
  supplierId: string;
  warehouseId: string;
  expectedDeliveryDate?: string;
  lines: { productId: string; quantityOrdered: number; unitCost: number }[];
}

export interface UpdatePurchaseOrderInput {
  expectedDeliveryDate: string | null;
}

export interface PurchaseOrderListFilters {
  supplierId?: string;
  warehouseId?: string;
  status?: PurchaseOrderStatus;
}
