import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type { StockLevel, StockLevelListFilters } from '../types/stockLevel';

const STOCK_LEVELS_PATH = '/api/v1/stock-levels';

export interface StockLevelRepository {
  list(
    page: number,
    pageSize: number,
    filters: StockLevelListFilters,
  ): Promise<PageResponse<StockLevel>>;
}

export const stockLevelApiRepository: StockLevelRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<StockLevel>>(STOCK_LEVELS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
};
