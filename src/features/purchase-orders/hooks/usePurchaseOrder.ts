import { useResource } from '../../../shared/hooks/useResource';
import {
  purchaseOrderApiRepository,
  type PurchaseOrderRepository,
} from '../services/purchaseOrderRepository';

export function usePurchaseOrder(
  purchaseOrderId: string,
  repository: PurchaseOrderRepository = purchaseOrderApiRepository,
) {
  return useResource(repository.getById, purchaseOrderId);
}
