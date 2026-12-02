import type { StatusTone } from '../../../shared/components/StatusBadge';

/** Unions of string literals, not TS `enum`s - see shared/types/role.ts for why. */
export const CycleCountStatus = {
  Open: 'OPEN',
  Approved: 'APPROVED',
  Cancelled: 'CANCELLED',
} as const;

export type CycleCountStatus = (typeof CycleCountStatus)[keyof typeof CycleCountStatus];

export const CYCLE_COUNT_STATUS_LABELS: Record<CycleCountStatus, string> = {
  [CycleCountStatus.Open]: 'Abierto',
  [CycleCountStatus.Approved]: 'Aprobado',
  [CycleCountStatus.Cancelled]: 'Cancelado',
};

export const CYCLE_COUNT_STATUS_TONES: Record<CycleCountStatus, StatusTone> = {
  [CycleCountStatus.Open]: 'primary',
  [CycleCountStatus.Approved]: 'success',
  [CycleCountStatus.Cancelled]: 'danger',
};

export const CycleCountScope = {
  Full: 'FULL',
  Selection: 'SELECTION',
} as const;

export type CycleCountScope = (typeof CycleCountScope)[keyof typeof CycleCountScope];

export const CYCLE_COUNT_SCOPE_LABELS: Record<CycleCountScope, string> = {
  [CycleCountScope.Full]: 'Completo',
  [CycleCountScope.Selection]: 'Selección',
};

export interface CycleCountLine {
  id: string;
  productId: string;
  countedQuantity: number | null;
}

export interface CycleCount {
  id: string;
  warehouseId: string;
  scope: CycleCountScope;
  status: CycleCountStatus;
  lines: CycleCountLine[];
}

/** `productIds` omitted counts every product with stock at the warehouse (FULL). */
export interface CreateCycleCountInput {
  warehouseId: string;
  productIds?: string[];
}

export interface CycleCountListFilters {
  warehouseId?: string;
  status?: CycleCountStatus;
}
