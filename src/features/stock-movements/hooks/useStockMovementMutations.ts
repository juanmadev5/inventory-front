import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import {
  stockMovementApiRepository,
  type StockMovementRepository,
} from '../services/stockMovementRepository';
import type { CreateStockMovementInput, CreateStockTransferInput } from '../types/stockMovement';

export function useStockMovementMutations(
  repository: StockMovementRepository = stockMovementApiRepository,
) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    recordMovement: (input: CreateStockMovementInput) => run(() => repository.create(input)),
    recordTransfer: (input: CreateStockTransferInput) => run(() => repository.transfer(input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
