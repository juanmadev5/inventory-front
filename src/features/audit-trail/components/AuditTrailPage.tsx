import { useState } from 'react';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import {
  FILTER_CLASS_NAME,
  LINK_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import {
  endOfLocalDayIso,
  formatDateTime,
  formatOptional,
  shortId,
  startOfLocalDayIso,
} from '../../../shared/utils/format';
import { labelsToSelectOptions } from '../../../shared/utils/options';
import { useAuditEntries } from '../hooks/useAuditEntries';
import {
  AUDIT_ACTION_LABELS,
  AUDIT_ENTITY_TYPE_LABELS,
  type AuditAction,
  type AuditEntityType,
  type AuditEntry,
} from '../types/auditEntry';
import { AuditEntryDialog } from './AuditEntryDialog';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** ADMIN only - the API's 07-audit-trail spec. */
export function AuditTrailPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters } = useAuditEntries();
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null);
  const [entityIdDraft, setEntityIdDraft] = useState('');
  const [occurredFromDate, setOccurredFromDate] = useState('');
  const [occurredToDate, setOccurredToDate] = useState('');

  function handleEntityIdChange(value: string) {
    setEntityIdDraft(value);
    const trimmedValue = value.trim();
    if (trimmedValue === '' || UUID_PATTERN.test(trimmedValue)) {
      setFilters({ ...filters, entityId: trimmedValue || undefined });
    }
  }

  function handleDateRangeChange(fromDate: string, toDate: string) {
    setOccurredFromDate(fromDate);
    setOccurredToDate(toDate);
    setFilters({
      ...filters,
      occurredFrom: startOfLocalDayIso(fromDate),
      occurredTo: endOfLocalDayIso(toDate),
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="Auditoría" />

      <div className="flex flex-wrap gap-2">
        <OptionSelect
          aria-label="Filtrar por entidad"
          placeholder="Todas las entidades"
          options={labelsToSelectOptions(AUDIT_ENTITY_TYPE_LABELS)}
          value={filters.entityType ?? ''}
          onChange={(event) =>
            setFilters({
              ...filters,
              entityType: (event.target.value || undefined) as AuditEntityType | undefined,
            })
          }
          className={FILTER_CLASS_NAME}
        />
        <OptionSelect
          aria-label="Filtrar por acción"
          placeholder="Todas las acciones"
          options={labelsToSelectOptions(AUDIT_ACTION_LABELS)}
          value={filters.action ?? ''}
          onChange={(event) =>
            setFilters({
              ...filters,
              action: (event.target.value || undefined) as AuditAction | undefined,
            })
          }
          className={FILTER_CLASS_NAME}
        />
        <input
          type="search"
          aria-label="Filtrar por id de entidad"
          placeholder="Id de entidad (UUID completo)"
          value={entityIdDraft}
          onChange={(event) => handleEntityIdChange(event.target.value)}
          className={FILTER_CLASS_NAME}
        />
        <label className="flex items-center gap-2 text-sm text-text-muted">
          Desde
          <input
            type="date"
            value={occurredFromDate}
            onChange={(event) => handleDateRangeChange(event.target.value, occurredToDate)}
            className={FILTER_CLASS_NAME}
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-text-muted">
          Hasta
          <input
            type="date"
            value={occurredToDate}
            onChange={(event) => handleDateRangeChange(occurredFromDate, event.target.value)}
            className={FILTER_CLASS_NAME}
          />
        </label>
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando auditoría..."
        emptyMessage="No hay entradas de auditoría para estos filtros."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Fecha</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Entidad</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Id</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Acción</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Usuario</th>
                  <th className={TABLE_CELL_CLASS_NAME} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((entry) => (
                  <tr key={entry.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {formatDateTime(entry.occurredAt)}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {AUDIT_ENTITY_TYPE_LABELS[entry.entityType]}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} font-mono text-xs text-text-muted`}>
                      {shortId(entry.entityId)}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {AUDIT_ACTION_LABELS[entry.action]}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {formatOptional(entry.actorUsername ?? entry.actorId)}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                      <button
                        type="button"
                        onClick={() => setSelectedEntry(entry)}
                        className={LINK_BUTTON_CLASS_NAME}
                      >
                        Ver cambios
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {selectedEntry && (
        <AuditEntryDialog entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
      )}
    </div>
  );
}
