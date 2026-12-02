import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { auditApiRepository, type AuditRepository } from '../services/auditRepository';
import type { AuditEntry, AuditListFilters } from '../types/auditEntry';

export function useAuditEntries(repository: AuditRepository = auditApiRepository) {
  return usePaginatedResource<AuditEntry, AuditListFilters>(repository.list, {});
}
