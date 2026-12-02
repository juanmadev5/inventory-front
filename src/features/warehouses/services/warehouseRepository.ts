import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  CreateWarehouseInput,
  UpdateWarehouseInput,
  Warehouse,
  WarehouseListFilters,
} from '../types/warehouse';

const WAREHOUSES_PATH = '/api/v1/warehouses';

export interface WarehouseRepository {
  list(
    page: number,
    pageSize: number,
    filters: WarehouseListFilters,
  ): Promise<PageResponse<Warehouse>>;
  getById(warehouseId: string): Promise<Warehouse>;
  create(input: CreateWarehouseInput): Promise<Warehouse>;
  update(warehouseId: string, input: UpdateWarehouseInput): Promise<Warehouse>;
}

export const warehouseApiRepository: WarehouseRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<Warehouse>>(WAREHOUSES_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async getById(warehouseId) {
    const response = await apiClient.get<Warehouse>(`${WAREHOUSES_PATH}/${warehouseId}`);
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<Warehouse>(WAREHOUSES_PATH, input);
    return response.data;
  },
  async update(warehouseId, input) {
    const response = await apiClient.patch<Warehouse>(`${WAREHOUSES_PATH}/${warehouseId}`, input);
    return response.data;
  },
};
