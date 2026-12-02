/**
 * The pending work the home screen surfaces - each count is "how many things are waiting
 * for someone to act", or `null` when it could not be loaded.
 */
export interface WorkQueueCounts {
  activeStockAlerts: number | null;
  salesOrdersToShip: number | null;
  purchaseOrdersToReceive: number | null;
  openCycleCounts: number | null;
}

export type WorkQueueKey = keyof WorkQueueCounts;
