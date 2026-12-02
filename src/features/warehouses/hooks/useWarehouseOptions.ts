import { useCallback } from 'react';
import { useLookupList } from '../../../shared/hooks/useLookupList';
import { warehouseApiRepository, type WarehouseRepository } from '../services/warehouseRepository';
import type { Warehouse } from '../types/warehouse';

export function useWarehouseOptions(
  repository: WarehouseRepository = warehouseApiRepository,
): Warehouse[] {
  const fetchFirstPage = useCallback(
    (page: number, pageSize: number) => repository.list(page, pageSize, {}),
    [repository],
  );
  return useLookupList(fetchFirstPage);
}
