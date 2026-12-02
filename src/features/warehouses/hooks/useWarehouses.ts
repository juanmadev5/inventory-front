import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { warehouseApiRepository, type WarehouseRepository } from '../services/warehouseRepository';
import type { Warehouse, WarehouseListFilters } from '../types/warehouse';

export function useWarehouses(repository: WarehouseRepository = warehouseApiRepository) {
  return usePaginatedResource<Warehouse, WarehouseListFilters>(repository.list, {});
}
