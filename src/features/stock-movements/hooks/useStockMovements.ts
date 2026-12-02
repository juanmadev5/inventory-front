import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import {
  stockMovementApiRepository,
  type StockMovementRepository,
} from '../services/stockMovementRepository';
import type { StockMovement, StockMovementListFilters } from '../types/stockMovement';

export function useStockMovements(
  repository: StockMovementRepository = stockMovementApiRepository,
) {
  return usePaginatedResource<StockMovement, StockMovementListFilters>(repository.list, {});
}
