import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { warehouseApiRepository, type WarehouseRepository } from '../services/warehouseRepository';
import type { CreateWarehouseInput, UpdateWarehouseInput } from '../types/warehouse';

export function useWarehouseMutations(repository: WarehouseRepository = warehouseApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createWarehouse: (input: CreateWarehouseInput) => run(() => repository.create(input)),
    updateWarehouse: (warehouseId: string, input: UpdateWarehouseInput) =>
      run(() => repository.update(warehouseId, input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
