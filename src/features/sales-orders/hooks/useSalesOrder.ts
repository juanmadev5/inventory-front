import { useResource } from '../../../shared/hooks/useResource';
import { salesOrderApiRepository, type SalesOrderRepository } from '../services/salesOrderRepository';

export function useSalesOrder(
  salesOrderId: string,
  repository: SalesOrderRepository = salesOrderApiRepository,
) {
  return useResource(repository.getById, salesOrderId);
}
