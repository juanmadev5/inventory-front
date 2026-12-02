/**
 * Route paths are always English, regardless of the UI language
 * (see docs/conventions/engineering.md's Language section).
 */
export const ROUTES = {
  login: '/login',
  dashboard: '/',
  categories: '/categories',
  products: '/products',
  warehouses: '/warehouses',
  stockLevels: '/stock-levels',
  stockMovements: '/stock-movements',
  stockAlerts: '/stock-alerts',
  suppliers: '/suppliers',
  purchaseOrders: '/purchase-orders',
  purchaseOrderDetail: '/purchase-orders/:purchaseOrderId',
  customers: '/customers',
  salesOrders: '/sales-orders',
  salesOrderDetail: '/sales-orders/:salesOrderId',
  cycleCounts: '/cycle-counts',
  cycleCountDetail: '/cycle-counts/:cycleCountId',
  reporting: '/reporting',
  auditTrail: '/audit-trail',
  users: '/users',
  webhooks: '/webhooks',
} as const;

export function purchaseOrderDetailPath(purchaseOrderId: string): string {
  return `${ROUTES.purchaseOrders}/${purchaseOrderId}`;
}

export function salesOrderDetailPath(salesOrderId: string): string {
  return `${ROUTES.salesOrders}/${salesOrderId}`;
}

export function cycleCountDetailPath(cycleCountId: string): string {
  return `${ROUTES.cycleCounts}/${cycleCountId}`;
}
