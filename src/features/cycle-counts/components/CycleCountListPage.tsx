import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { cycleCountDetailPath } from '../../../shared/config/routes';
import {
  FILTER_CLASS_NAME,
  LINK_BUTTON_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { Role } from '../../../shared/types/role';
import { shortId, toNameMap } from '../../../shared/utils/format';
import { labelsToSelectOptions, toSelectOptions } from '../../../shared/utils/options';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { useCycleCountMutations } from '../hooks/useCycleCountMutations';
import { useCycleCounts } from '../hooks/useCycleCounts';
import {
  CYCLE_COUNT_SCOPE_LABELS,
  CYCLE_COUNT_STATUS_LABELS,
  CYCLE_COUNT_STATUS_TONES,
  type CreateCycleCountInput,
  type CycleCountStatus,
} from '../types/cycleCount';
import { countedLineCount } from '../utils/cycleCountRules';
import { CycleCountCreateDialog } from './CycleCountCreateDialog';

export function CycleCountListPage() {
  const navigate = useNavigate();
  const { data, isLoading, error, page, setPage, filters, setFilters } = useCycleCounts();
  const { createCycleCount, isSaving, error: mutationError, clearError } = useCycleCountMutations();
  const warehouses = useWarehouseOptions();
  const products = useProductOptions();
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
  }

  async function handleCreate(input: CreateCycleCountInput) {
    const result = await createCycleCount(input);
    if (result.succeeded) {
      await navigate(cycleCountDetailPath(result.value.id));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Conteos cíclicos"
        actions={
          <RequireRole role={Role.Staff}>
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className={PRIMARY_BUTTON_CLASS_NAME}
            >
              Nuevo conteo
            </button>
          </RequireRole>
        }
      />

      <div className="flex flex-wrap gap-2">
        <OptionSelect
          aria-label="Filtrar por almacén"
          placeholder="Todos los almacenes"
          options={toSelectOptions(warehouses, (warehouse) => warehouse.name)}
          value={filters.warehouseId ?? ''}
          onChange={(event) =>
            setFilters({ ...filters, warehouseId: event.target.value || undefined })
          }
          className={FILTER_CLASS_NAME}
        />
        <OptionSelect
          aria-label="Filtrar por estado"
          placeholder="Todos los estados"
          options={labelsToSelectOptions(CYCLE_COUNT_STATUS_LABELS)}
          value={filters.status ?? ''}
          onChange={(event) =>
            setFilters({
              ...filters,
              status: (event.target.value || undefined) as CycleCountStatus | undefined,
            })
          }
          className={FILTER_CLASS_NAME}
        />
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando conteos..."
        emptyMessage="No hay conteos cíclicos para estos filtros."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Conteo</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Alcance</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Estado</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Progreso</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((cycleCount) => (
                  <tr key={cycleCount.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <Link to={cycleCountDetailPath(cycleCount.id)} className={LINK_BUTTON_CLASS_NAME}>
                        #{shortId(cycleCount.id)}
                      </Link>
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {warehouseNameById.get(cycleCount.warehouseId) ?? cycleCount.warehouseId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {CYCLE_COUNT_SCOPE_LABELS[cycleCount.scope]}
                    </td>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <StatusBadge
                        label={CYCLE_COUNT_STATUS_LABELS[cycleCount.status]}
                        tone={CYCLE_COUNT_STATUS_TONES[cycleCount.status]}
                      />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {countedLineCount(cycleCount.lines)} / {cycleCount.lines.length}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {isCreatingNew && (
        <CycleCountCreateDialog
          warehouseOptions={toSelectOptions(
            warehouses.filter((warehouse) => warehouse.active),
            (warehouse) => warehouse.name,
          )}
          productOptions={toSelectOptions(
            products.filter((product) => product.active),
            formatProductLabel,
          )}
          onSubmit={handleCreate}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
