/** A union of string literals, not a TS `enum` - see shared/types/role.ts for why. */
export const WebhookEventType = {
  StockAlertActivated: 'STOCK_ALERT_ACTIVATED',
  SalesOrderShipped: 'SALES_ORDER_SHIPPED',
  PurchaseOrderReceived: 'PURCHASE_ORDER_RECEIVED',
  CycleCountApproved: 'CYCLE_COUNT_APPROVED',
} as const;

export type WebhookEventType = (typeof WebhookEventType)[keyof typeof WebhookEventType];

export const WEBHOOK_EVENT_TYPE_LABELS: Record<WebhookEventType, string> = {
  [WebhookEventType.StockAlertActivated]: 'Alerta de stock activada',
  [WebhookEventType.SalesOrderShipped]: 'Orden de venta despachada',
  [WebhookEventType.PurchaseOrderReceived]: 'Orden de compra recibida',
  [WebhookEventType.CycleCountApproved]: 'Conteo cíclico aprobado',
};

export interface WebhookSubscription {
  id: string;
  url: string;
  eventTypes: WebhookEventType[];
  enabled: boolean;
}

/** `secret` is returned only on create - once, never retrievable again. */
export interface CreatedWebhookSubscription extends WebhookSubscription {
  secret: string;
}

export interface CreateWebhookSubscriptionInput {
  url: string;
  eventTypes: WebhookEventType[];
}

export interface UpdateWebhookSubscriptionInput {
  url?: string;
  eventTypes?: WebhookEventType[];
  enabled?: boolean;
}
