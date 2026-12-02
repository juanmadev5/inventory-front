import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import {
  purchaseOrderApiRepository,
  type PurchaseOrderRepository,
} from '../services/purchaseOrderRepository';
import type { CreatePurchaseOrderInput, UpdatePurchaseOrderInput } from '../types/purchaseOrder';

export function usePurchaseOrderMutations(
  repository: PurchaseOrderRepository = purchaseOrderApiRepository,
) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createPurchaseOrder: (input: CreatePurchaseOrderInput) => run(() => repository.create(input)),
    updatePurchaseOrder: (purchaseOrderId: string, input: UpdatePurchaseOrderInput) =>
      run(() => repository.update(purchaseOrderId, input)),
    placePurchaseOrder: (purchaseOrderId: string) => run(() => repository.place(purchaseOrderId)),
    cancelPurchaseOrder: (purchaseOrderId: string) => run(() => repository.cancel(purchaseOrderId)),
    receiveLine: (purchaseOrderId: string, lineId: string, quantity: number) =>
      run(() => repository.receiveLine(purchaseOrderId, lineId, quantity)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
