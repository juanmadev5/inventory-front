import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import {
  purchaseOrderApiRepository,
  type PurchaseOrderRepository,
} from '../services/purchaseOrderRepository';
import type { PurchaseOrder, PurchaseOrderListFilters } from '../types/purchaseOrder';

export function usePurchaseOrders(
  repository: PurchaseOrderRepository = purchaseOrderApiRepository,
) {
  return usePaginatedResource<PurchaseOrder, PurchaseOrderListFilters>(repository.list, {});
}
