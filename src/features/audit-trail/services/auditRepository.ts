import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type { AuditEntry, AuditListFilters } from '../types/auditEntry';

const AUDIT_PATH = '/api/v1/audit';

export interface AuditRepository {
  list(page: number, pageSize: number, filters: AuditListFilters): Promise<PageResponse<AuditEntry>>;
}

export const auditApiRepository: AuditRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<AuditEntry>>(AUDIT_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
};
