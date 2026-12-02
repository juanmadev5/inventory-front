import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  InventoryValuationFilters,
  InventoryValuationPage,
  StockAgingFilters,
  StockAgingRow,
  StockMovementSummary,
  StockMovementSummaryFilters,
} from '../types/report';

const REPORTS_PATH = '/api/v1/reports';

export interface ReportRepository {
  inventoryValuation(
    page: number,
    pageSize: number,
    filters: InventoryValuationFilters,
  ): Promise<InventoryValuationPage>;
  stockMovementSummary(filters: StockMovementSummaryFilters): Promise<StockMovementSummary>;
  stockAging(
    page: number,
    pageSize: number,
    filters: StockAgingFilters,
  ): Promise<PageResponse<StockAgingRow>>;
}

export const reportApiRepository: ReportRepository = {
  async inventoryValuation(page, pageSize, filters) {
    const response = await apiClient.get<InventoryValuationPage>(
      `${REPORTS_PATH}/inventory-valuation`,
      { params: { page, pageSize, ...filters } },
    );
    return response.data;
  },
  async stockMovementSummary(filters) {
    const response = await apiClient.get<StockMovementSummary>(
      `${REPORTS_PATH}/stock-movement-summary`,
      { params: filters },
    );
    return response.data;
  },
  async stockAging(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<StockAgingRow>>(
      `${REPORTS_PATH}/stock-aging`,
      { params: { page, pageSize, ...filters } },
    );
    return response.data;
  },
};
