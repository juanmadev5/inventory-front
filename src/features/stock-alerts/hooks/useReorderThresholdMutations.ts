import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { stockAlertApiRepository, type StockAlertRepository } from '../services/stockAlertRepository';
import type {
  CreateReorderThresholdInput,
  UpdateReorderThresholdInput,
} from '../types/stockAlert';

export function useReorderThresholdMutations(
  repository: StockAlertRepository = stockAlertApiRepository,
) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createThreshold: (input: CreateReorderThresholdInput) =>
      run(() => repository.createThreshold(input)),
    updateThreshold: (thresholdId: string, input: UpdateReorderThresholdInput) =>
      run(() => repository.updateThreshold(thresholdId, input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
