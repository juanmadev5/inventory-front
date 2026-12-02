import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  CreateStockMovementInput,
  CreateStockTransferInput,
  StockMovement,
  StockMovementListFilters,
  StockTransfer,
} from '../types/stockMovement';

const STOCK_MOVEMENTS_PATH = '/api/v1/stock-movements';

export interface StockMovementRepository {
  list(
    page: number,
    pageSize: number,
    filters: StockMovementListFilters,
  ): Promise<PageResponse<StockMovement>>;
  create(input: CreateStockMovementInput): Promise<StockMovement>;
  transfer(input: CreateStockTransferInput): Promise<StockTransfer>;
}

export const stockMovementApiRepository: StockMovementRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<StockMovement>>(STOCK_MOVEMENTS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<StockMovement>(STOCK_MOVEMENTS_PATH, input);
    return response.data;
  },
  async transfer(input) {
    const response = await apiClient.post<StockTransfer>(
      `${STOCK_MOVEMENTS_PATH}/transfers`,
      input,
    );
    return response.data;
  },
};
