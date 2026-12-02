import { useState } from 'react';
import { ListState } from '../../../shared/components/ListState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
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
import { formatOptional } from '../../../shared/utils/format';
import { useWarehouseMutations } from '../hooks/useWarehouseMutations';
import { useWarehouses } from '../hooks/useWarehouses';
import type { Warehouse } from '../types/warehouse';
import { WarehouseFormDialog, type WarehouseFormValues } from './WarehouseFormDialog';

type ActiveFilterOption = 'all' | 'active' | 'inactive';

export function WarehouseListPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters, refetch } = useWarehouses();
  const {
    createWarehouse,
    updateWarehouse,
    isSaving,
    error: mutationError,
    clearError,
  } = useWarehouseMutations();
  const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const activeFilterOption: ActiveFilterOption =
    filters.active === undefined ? 'all' : filters.active ? 'active' : 'inactive';

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
    setEditingWarehouse(null);
  }

  function handleActiveFilterChange(option: ActiveFilterOption) {
    setFilters(option === 'all' ? {} : { active: option === 'active' });
  }

  async function handleSubmit(values: WarehouseFormValues) {
    const result = editingWarehouse
      ? await updateWarehouse(editingWarehouse.id, values)
      : await createWarehouse(values);
    if (result.succeeded) {
      closeDialog();
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Almacenes"
        actions={
          <RequireRole role={Role.Manager}>
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className={PRIMARY_BUTTON_CLASS_NAME}
            >
              Nuevo almacén
            </button>
          </RequireRole>
        }
      />

      <select
        aria-label="Filtrar por estado"
        value={activeFilterOption}
        onChange={(event) => handleActiveFilterChange(event.target.value as ActiveFilterOption)}
        className={FILTER_CLASS_NAME}
      >
        <option value="all">Todos</option>
        <option value="active">Activos</option>
        <option value="inactive">Inactivos</option>
      </select>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando almacenes..."
        emptyMessage="No hay almacenes todavía."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Nombre</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Dirección</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Estado</th>
                  <th className={TABLE_CELL_CLASS_NAME} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((warehouse) => (
                  <tr key={warehouse.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>{warehouse.name}</td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {formatOptional(warehouse.address)}
                    </td>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <span className={warehouse.active ? 'text-success' : 'text-text-muted'}>
                        {warehouse.active ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                      <RequireRole role={Role.Manager}>
                        <button
                          type="button"
                          onClick={() => setEditingWarehouse(warehouse)}
                          className={LINK_BUTTON_CLASS_NAME}
                        >
                          Editar
                        </button>
                      </RequireRole>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {(isCreatingNew || editingWarehouse) && (
        <WarehouseFormDialog
          warehouse={editingWarehouse}
          onSubmit={handleSubmit}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
