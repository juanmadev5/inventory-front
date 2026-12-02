import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  CreateReorderThresholdInput,
  ReorderThreshold,
  ReorderThresholdListFilters,
  StockAlert,
  StockAlertListFilters,
  UpdateReorderThresholdInput,
} from '../types/stockAlert';

const STOCK_ALERTS_PATH = '/api/v1/stock-alerts';
const REORDER_THRESHOLDS_PATH = '/api/v1/reorder-thresholds';

export interface StockAlertRepository {
  listAlerts(
    page: number,
    pageSize: number,
    filters: StockAlertListFilters,
  ): Promise<PageResponse<StockAlert>>;
  listThresholds(
    page: number,
    pageSize: number,
    filters: ReorderThresholdListFilters,
  ): Promise<PageResponse<ReorderThreshold>>;
  createThreshold(input: CreateReorderThresholdInput): Promise<ReorderThreshold>;
  updateThreshold(thresholdId: string, input: UpdateReorderThresholdInput): Promise<ReorderThreshold>;
}

export const stockAlertApiRepository: StockAlertRepository = {
  async listAlerts(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<StockAlert>>(STOCK_ALERTS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async listThresholds(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<ReorderThreshold>>(REORDER_THRESHOLDS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async createThreshold(input) {
    const response = await apiClient.post<ReorderThreshold>(REORDER_THRESHOLDS_PATH, input);
    return response.data;
  },
  async updateThreshold(thresholdId, input) {
    const response = await apiClient.patch<ReorderThreshold>(
      `${REORDER_THRESHOLDS_PATH}/${thresholdId}`,
      input,
    );
    return response.data;
  },
};
