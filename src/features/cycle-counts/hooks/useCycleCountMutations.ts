import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { cycleCountApiRepository, type CycleCountRepository } from '../services/cycleCountRepository';
import type { CreateCycleCountInput } from '../types/cycleCount';

export function useCycleCountMutations(repository: CycleCountRepository = cycleCountApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createCycleCount: (input: CreateCycleCountInput) => run(() => repository.create(input)),
    recordCount: (cycleCountId: string, lineId: string, countedQuantity: number) =>
      run(() => repository.recordCount(cycleCountId, lineId, countedQuantity)),
    approveCycleCount: (cycleCountId: string) => run(() => repository.approve(cycleCountId)),
    cancelCycleCount: (cycleCountId: string) => run(() => repository.cancel(cycleCountId)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
