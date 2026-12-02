import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { cycleCountApiRepository, type CycleCountRepository } from '../services/cycleCountRepository';
import type { CycleCount, CycleCountListFilters } from '../types/cycleCount';

export function useCycleCounts(repository: CycleCountRepository = cycleCountApiRepository) {
  return usePaginatedResource<CycleCount, CycleCountListFilters>(repository.list, {});
}
