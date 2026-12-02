import { useState } from 'react';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect, type SelectOption } from '../../../shared/components/OptionSelect';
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
import { useReorderThresholdMutations } from '../hooks/useReorderThresholdMutations';
import { useReorderThresholds } from '../hooks/useReorderThresholds';
import type { CreateReorderThresholdInput, ReorderThreshold } from '../types/stockAlert';
import { ReorderThresholdFormDialog } from './ReorderThresholdFormDialog';
import { ProductLabel } from '../../../shared/components/ProductLabel';

interface ReorderThresholdTableProps {
  productOptions: SelectOption[];
  warehouseOptions: SelectOption[];
  productNameById: Map<string, string>;
  warehouseNameById: Map<string, string>;
}

export function ReorderThresholdTable({
  productOptions,
  warehouseOptions,
  productNameById,
  warehouseNameById,
}: ReorderThresholdTableProps) {
  const { data, isLoading, error, page, setPage, filters, setFilters, refetch } =
    useReorderThresholds();
  const { createThreshold, updateThreshold, isSaving, error: mutationError, clearError } =
    useReorderThresholdMutations();
  const [editingThreshold, setEditingThreshold] = useState<ReorderThreshold | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
    setEditingThreshold(null);
  }

  async function handleSubmit(input: CreateReorderThresholdInput) {
    const quantities = { reorderPoint: input.reorderPoint, reorderQuantity: input.reorderQuantity };
    const result = editingThreshold
      ? await updateThreshold(editingThreshold.id, quantities)
      : await createThreshold(input);
    if (result.succeeded) {
      closeDialog();
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <OptionSelect
            aria-label="Filtrar por producto"
            placeholder="Todos los productos"
            options={productOptions}
            value={filters.productId ?? ''}
            onChange={(event) =>
              setFilters({ ...filters, productId: event.target.value || undefined })
            }
            className={FILTER_CLASS_NAME}
          />
          <OptionSelect
            aria-label="Filtrar por almacén"
            placeholder="Todos los almacenes"
            options={warehouseOptions}
            value={filters.warehouseId ?? ''}
            onChange={(event) =>
              setFilters({ ...filters, warehouseId: event.target.value || undefined })
            }
            className={FILTER_CLASS_NAME}
          />
        </div>
        <RequireRole role={Role.Manager}>
          <button
            type="button"
            onClick={() => setIsCreatingNew(true)}
            className={PRIMARY_BUTTON_CLASS_NAME}
          >
            Nuevo umbral
          </button>
        </RequireRole>
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando umbrales..."
        emptyMessage="No hay umbrales de reorden configurados."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Punto de reorden</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Reorden sugerido</th>
                  <th className={TABLE_CELL_CLASS_NAME} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((threshold) => (
                  <tr key={threshold.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      <ProductLabel label={productNameById.get(threshold.productId) ?? threshold.productId} />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {warehouseNameById.get(threshold.warehouseId) ?? threshold.warehouseId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {threshold.reorderPoint}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {threshold.reorderQuantity}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                      <RequireRole role={Role.Manager}>
                        <button
                          type="button"
                          onClick={() => setEditingThreshold(threshold)}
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

      {(isCreatingNew || editingThreshold) && (
        <ReorderThresholdFormDialog
          threshold={editingThreshold}
          productOptions={productOptions}
          warehouseOptions={warehouseOptions}
          productNameById={productNameById}
          warehouseNameById={warehouseNameById}
          onSubmit={handleSubmit}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
