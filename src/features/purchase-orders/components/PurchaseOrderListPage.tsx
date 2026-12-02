import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { OrderFormDialog, type OrderFormLabels } from '../../../shared/components/OrderFormDialog';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { purchaseOrderDetailPath } from '../../../shared/config/routes';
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
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useSupplierOptions } from '../../suppliers/hooks/useSupplierOptions';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { usePurchaseOrderMutations } from '../hooks/usePurchaseOrderMutations';
import { usePurchaseOrders } from '../hooks/usePurchaseOrders';
import {
  PURCHASE_ORDER_STATUS_LABELS,
  PURCHASE_ORDER_STATUS_TONES,
  type PurchaseOrderStatus,
} from '../types/purchaseOrder';
import { purchaseOrderTotal } from '../utils/purchaseOrderRules';

const ORDER_FORM_LABELS: OrderFormLabels = {
  title: 'Nueva orden de compra',
  counterparty: 'Proveedor',
  counterpartyPlaceholder: 'Selecciona un proveedor',
  warehouse: 'Almacén de destino',
  date: 'Entrega esperada (opcional)',
  unitAmount: 'Costo unitario',
};

export function PurchaseOrderListPage() {
  const navigate = useNavigate();
  const { data, isLoading, error, page, setPage, filters, setFilters } = usePurchaseOrders();
  const { createPurchaseOrder, isSaving, error: mutationError, clearError } =
    usePurchaseOrderMutations();
  const suppliers = useSupplierOptions();
  const warehouses = useWarehouseOptions();
  const products = useProductOptions();
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const supplierNameById = toNameMap(suppliers, (supplier) => supplier.name);
  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
  }

  async function handleCreate(draft: OrderDraft) {
    const result = await createPurchaseOrder({
      supplierId: draft.counterpartyId,
      warehouseId: draft.warehouseId,
      expectedDeliveryDate: draft.date,
      lines: draft.lines.map((line) => ({
        productId: line.productId,
        quantityOrdered: line.quantityOrdered,
        unitCost: line.unitAmount,
      })),
    });
    if (result.succeeded) {
      await navigate(purchaseOrderDetailPath(result.value.id));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Órdenes de compra"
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
          aria-label="Filtrar por proveedor"
          placeholder="Todos los proveedores"
          options={toSelectOptions(suppliers, (supplier) => supplier.name)}
          value={filters.supplierId ?? ''}
          onChange={(event) => setFilters({ ...filters, supplierId: event.target.value || undefined })}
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
          options={labelsToSelectOptions(PURCHASE_ORDER_STATUS_LABELS)}
          value={filters.status ?? ''}
          onChange={(event) =>
            setFilters({
              ...filters,
              status: (event.target.value || undefined) as PurchaseOrderStatus | undefined,
            })
          }
          className={FILTER_CLASS_NAME}
        />
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando órdenes de compra..."
        emptyMessage="No hay órdenes de compra para estos filtros."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Orden</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Proveedor</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Estado</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Entrega esperada</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Total</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((purchaseOrder) => (
                  <tr key={purchaseOrder.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <Link
                        to={purchaseOrderDetailPath(purchaseOrder.id)}
                        className={LINK_BUTTON_CLASS_NAME}
                      >
                        #{shortId(purchaseOrder.id)}
                      </Link>
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {supplierNameById.get(purchaseOrder.supplierId) ?? purchaseOrder.supplierId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {warehouseNameById.get(purchaseOrder.warehouseId) ?? purchaseOrder.warehouseId}
                    </td>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <StatusBadge
                        label={PURCHASE_ORDER_STATUS_LABELS[purchaseOrder.status]}
                        tone={PURCHASE_ORDER_STATUS_TONES[purchaseOrder.status]}
                      />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {formatDate(purchaseOrder.expectedDeliveryDate)}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {formatMoney(purchaseOrderTotal(purchaseOrder.lines))}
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
          counterpartyOptions={toSelectOptions(suppliers, (supplier) => supplier.name)}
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
