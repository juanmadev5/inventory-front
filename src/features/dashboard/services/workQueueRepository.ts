import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import { CycleCountStatus } from '../../cycle-counts/types/cycleCount';
import { PurchaseOrderStatus } from '../../purchase-orders/types/purchaseOrder';
import { SalesOrderStatus } from '../../sales-orders/types/salesOrder';

// One item is enough: only the envelope's totalCount is read.
const COUNT_ONLY_PAGE_SIZE = 1;
const FIRST_PAGE = 1;

// The statuses that mean "someone still has to act on this": a confirmed sales order is
// waiting to ship, an ordered purchase order is waiting to be received (both include the
// partially done ones), an open count is waiting to be counted or approved.
const SALES_ORDER_TO_SHIP_STATUS = SalesOrderStatus.Confirmed;
const PURCHASE_ORDER_TO_RECEIVE_STATUS = PurchaseOrderStatus.Ordered;
const OPEN_CYCLE_COUNT_STATUS = CycleCountStatus.Open;

export interface WorkQueueRepository {
  countActiveStockAlerts(): Promise<number>;
  countSalesOrdersToShip(): Promise<number>;
  countPurchaseOrdersToReceive(): Promise<number>;
  countOpenCycleCounts(): Promise<number>;
}

async function countItems(path: string, filters: Record<string, string> = {}): Promise<number> {
  const response = await apiClient.get<PageResponse<unknown>>(path, {
    params: { page: FIRST_PAGE, pageSize: COUNT_ONLY_PAGE_SIZE, ...filters },
  });
  return response.data.totalCount;
}

export const workQueueApiRepository: WorkQueueRepository = {
  countActiveStockAlerts: () => countItems('/api/v1/stock-alerts'),
  countSalesOrdersToShip: () =>
    countItems('/api/v1/sales-orders', { status: SALES_ORDER_TO_SHIP_STATUS }),
  countPurchaseOrdersToReceive: () =>
    countItems('/api/v1/purchase-orders', { status: PURCHASE_ORDER_TO_RECEIVE_STATUS }),
  countOpenCycleCounts: () => countItems('/api/v1/cycle-counts', { status: OPEN_CYCLE_COUNT_STATUS }),
};
