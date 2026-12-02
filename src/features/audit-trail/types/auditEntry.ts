/** Unions of string literals, not TS `enum`s - see shared/types/role.ts for why. */
export const AuditEntityType = {
  Category: 'CATEGORY',
  Product: 'PRODUCT',
  Warehouse: 'WAREHOUSE',
  Supplier: 'SUPPLIER',
  PurchaseOrder: 'PURCHASE_ORDER',
  ReorderThreshold: 'REORDER_THRESHOLD',
  Customer: 'CUSTOMER',
  SalesOrder: 'SALES_ORDER',
  CycleCount: 'CYCLE_COUNT',
  User: 'USER',
  WebhookSubscription: 'WEBHOOK_SUBSCRIPTION',
} as const;

export type AuditEntityType = (typeof AuditEntityType)[keyof typeof AuditEntityType];

export const AUDIT_ENTITY_TYPE_LABELS: Record<AuditEntityType, string> = {
  [AuditEntityType.Category]: 'Categoría',
  [AuditEntityType.Product]: 'Producto',
  [AuditEntityType.Warehouse]: 'Almacén',
  [AuditEntityType.Supplier]: 'Proveedor',
  [AuditEntityType.PurchaseOrder]: 'Orden de compra',
  [AuditEntityType.ReorderThreshold]: 'Umbral de reorden',
  [AuditEntityType.Customer]: 'Cliente',
  [AuditEntityType.SalesOrder]: 'Orden de venta',
  [AuditEntityType.CycleCount]: 'Conteo cíclico',
  [AuditEntityType.User]: 'Usuario',
  [AuditEntityType.WebhookSubscription]: 'Webhook',
};

export const AuditAction = {
  Created: 'CREATED',
  Updated: 'UPDATED',
} as const;

export type AuditAction = (typeof AuditAction)[keyof typeof AuditAction];

export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  [AuditAction.Created]: 'Creación',
  [AuditAction.Updated]: 'Modificación',
};

export type AuditSnapshot = Record<string, unknown>;

export interface AuditEntry {
  id: string;
  entityType: AuditEntityType;
  entityId: string;
  action: AuditAction;
  actorId: string | null;
  actorUsername: string | null;
  occurredAt: string;
  oldValue: AuditSnapshot | null;
  newValue: AuditSnapshot;
}

export interface AuditListFilters {
  entityType?: AuditEntityType;
  entityId?: string;
  action?: AuditAction;
  occurredFrom?: string;
  occurredTo?: string;
}
