import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { salesOrderApiRepository, type SalesOrderRepository } from '../services/salesOrderRepository';
import type { CreateSalesOrderInput, UpdateSalesOrderInput } from '../types/salesOrder';

export function useSalesOrderMutations(repository: SalesOrderRepository = salesOrderApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createSalesOrder: (input: CreateSalesOrderInput) => run(() => repository.create(input)),
    updateSalesOrder: (salesOrderId: string, input: UpdateSalesOrderInput) =>
      run(() => repository.update(salesOrderId, input)),
    confirmSalesOrder: (salesOrderId: string) => run(() => repository.confirm(salesOrderId)),
    cancelSalesOrder: (salesOrderId: string) => run(() => repository.cancel(salesOrderId)),
    shipLine: (salesOrderId: string, lineId: string, quantity: number) =>
      run(() => repository.shipLine(salesOrderId, lineId, quantity)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
