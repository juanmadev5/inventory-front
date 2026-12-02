import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { stockAlertApiRepository, type StockAlertRepository } from '../services/stockAlertRepository';
import type { StockAlert, StockAlertListFilters } from '../types/stockAlert';

export function useStockAlerts(repository: StockAlertRepository = stockAlertApiRepository) {
  return usePaginatedResource<StockAlert, StockAlertListFilters>(repository.listAlerts, {});
}
