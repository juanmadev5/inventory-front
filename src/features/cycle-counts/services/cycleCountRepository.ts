import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type { CreateCycleCountInput, CycleCount, CycleCountListFilters } from '../types/cycleCount';

const CYCLE_COUNTS_PATH = '/api/v1/cycle-counts';

function cycleCountPath(cycleCountId: string): string {
  return `${CYCLE_COUNTS_PATH}/${cycleCountId}`;
}

export interface CycleCountRepository {
  list(
    page: number,
    pageSize: number,
    filters: CycleCountListFilters,
  ): Promise<PageResponse<CycleCount>>;
  getById(cycleCountId: string): Promise<CycleCount>;
  create(input: CreateCycleCountInput): Promise<CycleCount>;
  recordCount(cycleCountId: string, lineId: string, countedQuantity: number): Promise<CycleCount>;
  approve(cycleCountId: string): Promise<CycleCount>;
  cancel(cycleCountId: string): Promise<CycleCount>;
}

export const cycleCountApiRepository: CycleCountRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<CycleCount>>(CYCLE_COUNTS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async getById(cycleCountId) {
    const response = await apiClient.get<CycleCount>(cycleCountPath(cycleCountId));
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<CycleCount>(CYCLE_COUNTS_PATH, input);
    return response.data;
  },
  async recordCount(cycleCountId, lineId, countedQuantity) {
    const response = await apiClient.post<CycleCount>(
      `${cycleCountPath(cycleCountId)}/lines/${lineId}/count`,
      { countedQuantity },
    );
    return response.data;
  },
  async approve(cycleCountId) {
    const response = await apiClient.post<CycleCount>(`${cycleCountPath(cycleCountId)}/approval`);
    return response.data;
  },
  async cancel(cycleCountId) {
    const response = await apiClient.post<CycleCount>(
      `${cycleCountPath(cycleCountId)}/cancellation`,
    );
    return response.data;
  },
};
