import type { StatusTone } from '../../../shared/components/StatusBadge';

/** A union of string literals, not a TS `enum` - see shared/types/role.ts for why. */
export const SalesOrderStatus = {
  Draft: 'DRAFT',
  Confirmed: 'CONFIRMED',
  Shipped: 'SHIPPED',
  Cancelled: 'CANCELLED',
} as const;

export type SalesOrderStatus = (typeof SalesOrderStatus)[keyof typeof SalesOrderStatus];

export const SALES_ORDER_STATUS_LABELS: Record<SalesOrderStatus, string> = {
  [SalesOrderStatus.Draft]: 'Borrador',
  [SalesOrderStatus.Confirmed]: 'Confirmada',
  [SalesOrderStatus.Shipped]: 'Despachada',
  [SalesOrderStatus.Cancelled]: 'Cancelada',
};

export const SALES_ORDER_STATUS_TONES: Record<SalesOrderStatus, StatusTone> = {
  [SalesOrderStatus.Draft]: 'neutral',
  [SalesOrderStatus.Confirmed]: 'primary',
  [SalesOrderStatus.Shipped]: 'success',
  [SalesOrderStatus.Cancelled]: 'danger',
};

export interface SalesOrderLine {
  id: string;
  productId: string;
  quantityOrdered: number;
  quantityShipped: number;
  unitPrice: number;
}

export interface SalesOrder {
  id: string;
  customerId: string;
  warehouseId: string;
  status: SalesOrderStatus;
  expectedShipDate: string | null;
  lines: SalesOrderLine[];
}

export interface CreateSalesOrderInput {
  customerId: string;
  warehouseId: string;
  expectedShipDate?: string;
  lines: { productId: string; quantityOrdered: number; unitPrice: number }[];
}

export interface UpdateSalesOrderInput {
  expectedShipDate: string | null;
}

export interface SalesOrderListFilters {
  customerId?: string;
  warehouseId?: string;
  status?: SalesOrderStatus;
}
