import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { stockAlertApiRepository, type StockAlertRepository } from '../services/stockAlertRepository';
import type { ReorderThreshold, ReorderThresholdListFilters } from '../types/stockAlert';

export function useReorderThresholds(repository: StockAlertRepository = stockAlertApiRepository) {
  return usePaginatedResource<ReorderThreshold, ReorderThresholdListFilters>(
    repository.listThresholds,
    {},
  );
}
