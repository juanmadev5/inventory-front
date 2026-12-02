import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { salesOrderApiRepository, type SalesOrderRepository } from '../services/salesOrderRepository';
import type { SalesOrder, SalesOrderListFilters } from '../types/salesOrder';

export function useSalesOrders(repository: SalesOrderRepository = salesOrderApiRepository) {
  return usePaginatedResource<SalesOrder, SalesOrderListFilters>(repository.list, {});
}
