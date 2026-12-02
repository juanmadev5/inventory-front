import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { OrderFormDialog, type OrderFormLabels } from '../../../shared/components/OrderFormDialog';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { salesOrderDetailPath } from '../../../shared/config/routes';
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
import type { OrderDraft } from '../../../shared/types/orderDraft';
import { Role } from '../../../shared/types/role';
import { formatDate, formatMoney, shortId, toNameMap } from '../../../shared/utils/format';
import { labelsToSelectOptions, toSelectOptions } from '../../../shared/utils/options';
import { useCustomerOptions } from '../../customers/hooks/useCustomerOptions';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { useSalesOrderMutations } from '../hooks/useSalesOrderMutations';
import { useSalesOrders } from '../hooks/useSalesOrders';
import {
  SALES_ORDER_STATUS_LABELS,
  SALES_ORDER_STATUS_TONES,
  type SalesOrderStatus,
} from '../types/salesOrder';
import { salesOrderTotal } from '../utils/salesOrderRules';

const ORDER_FORM_LABELS: OrderFormLabels = {
  title: 'Nueva orden de venta',
  counterparty: 'Cliente',
  counterpartyPlaceholder: 'Selecciona un cliente',
  warehouse: 'Almacén de despacho',
  date: 'Despacho esperado (opcional)',
  unitAmount: 'Precio unitario',
};

export function SalesOrderListPage() {
  const navigate = useNavigate();
  const { data, isLoading, error, page, setPage, filters, setFilters } = useSalesOrders();
  const { createSalesOrder, isSaving, error: mutationError, clearError } = useSalesOrderMutations();
  const customers = useCustomerOptions();
  const warehouses = useWarehouseOptions();
  const products = useProductOptions();
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const customerNameById = toNameMap(customers, (customer) => customer.name);
  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
  }

  async function handleCreate(draft: OrderDraft) {
    const result = await createSalesOrder({
      customerId: draft.counterpartyId,
      warehouseId: draft.warehouseId,
      expectedShipDate: draft.date,
      lines: draft.lines.map((line) => ({
        productId: line.productId,
        quantityOrdered: line.quantityOrdered,
        unitPrice: line.unitAmount,
      })),
    });
    if (result.succeeded) {
      await navigate(salesOrderDetailPath(result.value.id));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Órdenes de venta"
        actions={
          <RequireRole role={Role.Manager}>
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className={PRIMARY_BUTTON_CLASS_NAME}
            >
              Nueva orden
            </button>
          </RequireRole>
        }
      />

      <div className="flex flex-wrap gap-2">
        <OptionSelect
          aria-label="Filtrar por cliente"
          placeholder="Todos los clientes"
          options={toSelectOptions(customers, (customer) => customer.name)}
          value={filters.customerId ?? ''}
          onChange={(event) => setFilters({ ...filters, customerId: event.target.value || undefined })}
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
          aria-label="Filtrar por estado"
          placeholder="Todos los estados"
          options={labelsToSelectOptions(SALES_ORDER_STATUS_LABELS)}
          value={filters.status ?? ''}
          onChange={(event) =>
            setFilters({
              ...filters,
              status: (event.target.value || undefined) as SalesOrderStatus | undefined,
            })
          }
          className={FILTER_CLASS_NAME}
        />
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando órdenes de venta..."
        emptyMessage="No hay órdenes de venta para estos filtros."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Orden</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Cliente</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Estado</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Despacho esperado</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Total</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((salesOrder) => (
                  <tr key={salesOrder.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <Link to={salesOrderDetailPath(salesOrder.id)} className={LINK_BUTTON_CLASS_NAME}>
                        #{shortId(salesOrder.id)}
                      </Link>
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {customerNameById.get(salesOrder.customerId) ?? salesOrder.customerId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {warehouseNameById.get(salesOrder.warehouseId) ?? salesOrder.warehouseId}
                    </td>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <StatusBadge
                        label={SALES_ORDER_STATUS_LABELS[salesOrder.status]}
                        tone={SALES_ORDER_STATUS_TONES[salesOrder.status]}
                      />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {formatDate(salesOrder.expectedShipDate)}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {formatMoney(salesOrderTotal(salesOrder.lines))}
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
        <OrderFormDialog
          labels={ORDER_FORM_LABELS}
          counterpartyOptions={toSelectOptions(customers, (customer) => customer.name)}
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
