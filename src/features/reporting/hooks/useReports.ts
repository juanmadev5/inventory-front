import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { useResource } from '../../../shared/hooks/useResource';
import { reportApiRepository, type ReportRepository } from '../services/reportRepository';
import type {
  InventoryValuationFilters,
  InventoryValuationPage,
  InventoryValuationRow,
  StockAgingFilters,
  StockAgingRow,
  StockMovementSummaryFilters,
} from '../types/report';

export function useInventoryValuation(repository: ReportRepository = reportApiRepository) {
  return usePaginatedResource<
    InventoryValuationRow,
    InventoryValuationFilters,
    InventoryValuationPage
  >(repository.inventoryValuation, {});
}

export function useStockMovementSummary(
  filters: StockMovementSummaryFilters,
  repository: ReportRepository = reportApiRepository,
) {
  return useResource(repository.stockMovementSummary, filters);
}

export function useStockAging(repository: ReportRepository = reportApiRepository) {
  return usePaginatedResource<StockAgingRow, StockAgingFilters>(repository.stockAging, {});
}
