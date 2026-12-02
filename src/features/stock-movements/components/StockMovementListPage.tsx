import { useState } from 'react';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
import {
  FILTER_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  SECONDARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { Role } from '../../../shared/types/role';
import {
  endOfLocalDayIso,
  formatDateTime,
  formatOptional,
  startOfLocalDayIso,
  toNameMap,
} from '../../../shared/utils/format';
import { labelsToSelectOptions, toSelectOptions } from '../../../shared/utils/options';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { useStockMovementMutations } from '../hooks/useStockMovementMutations';
import { useStockMovements } from '../hooks/useStockMovements';
import {
  STOCK_MOVEMENT_TYPE_LABELS,
  type CreateStockMovementInput,
  type CreateStockTransferInput,
  type StockMovementType,
} from '../types/stockMovement';
import { signedQuantity } from '../utils/movementRules';
import { StockMovementFormDialog } from './StockMovementFormDialog';
import { StockTransferDialog } from './StockTransferDialog';
import { ProductLabel } from '../../../shared/components/ProductLabel';

type OpenDialog = 'none' | 'movement' | 'transfer';

export function StockMovementListPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters, refetch } =
    useStockMovements();
  const { recordMovement, recordTransfer, isSaving, error: mutationError, clearError } =
    useStockMovementMutations();
  const products = useProductOptions();
  const warehouses = useWarehouseOptions();
  const [openDialog, setOpenDialog] = useState<OpenDialog>('none');
  const [occurredFromDate, setOccurredFromDate] = useState('');
  const [occurredToDate, setOccurredToDate] = useState('');

  const productNameById = toNameMap(products, formatProductLabel);
  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);
  const activeProductOptions = toSelectOptions(
    products.filter((product) => product.active),
    formatProductLabel,
  );
  const activeWarehouseOptions = toSelectOptions(
    warehouses.filter((warehouse) => warehouse.active),
    (warehouse) => warehouse.name,
  );

  function closeDialog() {
    clearError();
    setOpenDialog('none');
  }

  async function handleRecordMovement(input: CreateStockMovementInput) {
    const result = await recordMovement(input);
    if (result.succeeded) {
      closeDialog();
      refetch();
    }
  }

  async function handleRecordTransfer(input: CreateStockTransferInput) {
    const result = await recordTransfer(input);
    if (result.succeeded) {
      closeDialog();
      refetch();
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
      <PageHeader
        title="Movimientos de stock"
        actions={
          <RequireRole role={Role.Staff}>
            <button
              type="button"
              onClick={() => setOpenDialog('transfer')}
              className={SECONDARY_BUTTON_CLASS_NAME}
            >
              Transferir
            </button>
            <button
              type="button"
              onClick={() => setOpenDialog('movement')}
              className={PRIMARY_BUTTON_CLASS_NAME}
            >
              Registrar movimiento
            </button>
          </RequireRole>
        }
      />

      <div className="flex flex-wrap gap-2">
        <OptionSelect
          aria-label="Filtrar por producto"
          placeholder="Todos los productos"
          options={toSelectOptions(products, formatProductLabel)}
          value={filters.productId ?? ''}
          onChange={(event) => setFilters({ ...filters, productId: event.target.value || undefined })}
          className={FILTER_CLASS_NAME}
        />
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
          aria-label="Filtrar por tipo"
          placeholder="Todos los tipos"
          options={labelsToSelectOptions(STOCK_MOVEMENT_TYPE_LABELS)}
          value={filters.type ?? ''}
          onChange={(event) =>
            setFilters({
              ...filters,
              type: (event.target.value || undefined) as StockMovementType | undefined,
            })
          }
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
        loadingMessage="Cargando movimientos..."
        emptyMessage="No hay movimientos para estos filtros."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Fecha</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Tipo</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Cantidad</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Referencia</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((movement) => {
                  const quantity = signedQuantity(movement.type, movement.quantity);
                  return (
                    <tr key={movement.id} className={TABLE_ROW_CLASS_NAME}>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                        {formatDateTime(movement.occurredAt)}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        {STOCK_MOVEMENT_TYPE_LABELS[movement.type]}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        <ProductLabel label={productNameById.get(movement.productId) ?? movement.productId} />
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        {warehouseNameById.get(movement.warehouseId) ?? movement.warehouseId}
                      </td>
                      <td
                        className={`${TABLE_CELL_CLASS_NAME} text-right font-medium ${
                          quantity > 0 ? 'text-success' : 'text-danger'
                        }`}
                      >
                        {quantity > 0 ? `+${quantity}` : quantity}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                        {formatOptional(movement.reference)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {openDialog === 'movement' && (
        <StockMovementFormDialog
          productOptions={activeProductOptions}
          warehouseOptions={activeWarehouseOptions}
          onSubmit={handleRecordMovement}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}

      {openDialog === 'transfer' && (
        <StockTransferDialog
          productOptions={activeProductOptions}
          warehouseOptions={activeWarehouseOptions}
          onSubmit={handleRecordTransfer}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
