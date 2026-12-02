import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { stockLevelApiRepository, type StockLevelRepository } from '../services/stockLevelRepository';
import type { StockLevel, StockLevelListFilters } from '../types/stockLevel';

export function useStockLevels(repository: StockLevelRepository = stockLevelApiRepository) {
  return usePaginatedResource<StockLevel, StockLevelListFilters>(repository.list, {});
}
