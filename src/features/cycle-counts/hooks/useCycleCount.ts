import { useResource } from '../../../shared/hooks/useResource';
import { cycleCountApiRepository, type CycleCountRepository } from '../services/cycleCountRepository';

export function useCycleCount(
  cycleCountId: string,
  repository: CycleCountRepository = cycleCountApiRepository,
) {
  return useResource(repository.getById, cycleCountId);
}
