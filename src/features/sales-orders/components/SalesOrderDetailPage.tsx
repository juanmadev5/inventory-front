import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';
import { DateDialog } from '../../../shared/components/DateDialog';
import { DetailField } from '../../../shared/components/DetailField';
import { ListState } from '../../../shared/components/ListState';
import { OrderLinesTable, type OrderLineView } from '../../../shared/components/OrderLinesTable';
import { PageHeader } from '../../../shared/components/PageHeader';
import { QuantityDialog } from '../../../shared/components/QuantityDialog';
import { RequireRole } from '../../../shared/components/RequireRole';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { ROUTES } from '../../../shared/config/routes';
import type { ActionResult } from '../../../shared/hooks/useAsyncAction';
import {
  DANGER_BUTTON_CLASS_NAME,
  LINK_BUTTON_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { Role } from '../../../shared/types/role';
import { formatDate, formatMoney, shortId, toNameMap } from '../../../shared/utils/format';
import { useCustomerOptions } from '../../customers/hooks/useCustomerOptions';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { useSalesOrder } from '../hooks/useSalesOrder';
import { useSalesOrderMutations } from '../hooks/useSalesOrderMutations';
import {
  SALES_ORDER_STATUS_LABELS,
  SALES_ORDER_STATUS_TONES,
  type SalesOrder,
} from '../types/salesOrder';
import {
  canCancelSalesOrder,
  canConfirmSalesOrder,
  canEditSalesOrder,
  canShipSalesOrder,
  salesOrderTotal,
} from '../utils/salesOrderRules';

type PendingAction =
  | { kind: 'confirm' }
  | { kind: 'cancel' }
  | { kind: 'editDate' }
  | { kind: 'ship'; line: OrderLineView; remaining: number };

export function SalesOrderDetailPage() {
  const { salesOrderId = '' } = useParams();
  const { data: salesOrder, isLoading, error, setData } = useSalesOrder(salesOrderId);
  const {
    updateSalesOrder,
    confirmSalesOrder,
    cancelSalesOrder,
    shipLine,
    isSaving,
    error: mutationError,
    clearError,
  } = useSalesOrderMutations();
  const customers = useCustomerOptions();
  const warehouses = useWarehouseOptions();
  const products = useProductOptions();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  const customerNameById = toNameMap(customers, (customer) => customer.name);
  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);
  const productNameById = toNameMap(products, formatProductLabel);
  const submitError = mutationError?.message ?? null;

  function closeDialog() {
    clearError();
    setPendingAction(null);
  }

  function applyResult(result: ActionResult<SalesOrder>) {
    if (result.succeeded) {
      setData(result.value);
      closeDialog();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to={ROUTES.salesOrders} className={LINK_BUTTON_CLASS_NAME}>
        ← Órdenes de venta
      </Link>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={false}
        loadingMessage="Cargando orden de venta..."
        emptyMessage=""
      >
        {salesOrder && (
          <>
            <PageHeader
              title={`Orden de venta #${shortId(salesOrder.id)}`}
              actions={
                <RequireRole role={Role.Manager}>
                  {canConfirmSalesOrder(salesOrder.status) && (
                    <button
                      type="button"
                      onClick={() => setPendingAction({ kind: 'confirm' })}
                      className={PRIMARY_BUTTON_CLASS_NAME}
                    >
                      Confirmar orden
                    </button>
                  )}
                  {canCancelSalesOrder(salesOrder.status) && (
                    <button
                      type="button"
                      onClick={() => setPendingAction({ kind: 'cancel' })}
                      className={DANGER_BUTTON_CLASS_NAME}
                    >
                      Cancelar orden
                    </button>
                  )}
                </RequireRole>
              }
            />

            <dl className="grid gap-4 rounded-md border border-border bg-surface p-4 md:grid-cols-4">
              <DetailField label="Estado">
                <StatusBadge
                  label={SALES_ORDER_STATUS_LABELS[salesOrder.status]}
                  tone={SALES_ORDER_STATUS_TONES[salesOrder.status]}
                />
              </DetailField>
              <DetailField label="Cliente">
                {customerNameById.get(salesOrder.customerId) ?? salesOrder.customerId}
              </DetailField>
              <DetailField label="Almacén de despacho">
                {warehouseNameById.get(salesOrder.warehouseId) ?? salesOrder.warehouseId}
              </DetailField>
              <DetailField label="Despacho esperado">
                <span className="flex items-center gap-2">
                  {formatDate(salesOrder.expectedShipDate)}
                  {canEditSalesOrder(salesOrder.status) && (
                    <RequireRole role={Role.Manager}>
                      <button
                        type="button"
                        onClick={() => setPendingAction({ kind: 'editDate' })}
                        className={LINK_BUTTON_CLASS_NAME}
                      >
                        Cambiar
                      </button>
                    </RequireRole>
                  )}
                </span>
              </DetailField>
              <DetailField label="Total">
                <span className="font-semibold">{formatMoney(salesOrderTotal(salesOrder.lines))}</span>
              </DetailField>
            </dl>

            <OrderLinesTable
              lines={salesOrder.lines.map((line) => ({
                id: line.id,
                productId: line.productId,
                quantityOrdered: line.quantityOrdered,
                quantityFulfilled: line.quantityShipped,
                unitAmount: line.unitPrice,
              }))}
              productNameById={productNameById}
              fulfilledLabel="Despachado"
              unitAmountLabel="Precio unitario"
              renderAction={(line, remaining) =>
                canShipSalesOrder(salesOrder.status) &&
                remaining > 0 && (
                  <RequireRole role={Role.Staff}>
                    <button
                      type="button"
                      onClick={() => setPendingAction({ kind: 'ship', line, remaining })}
                      className={LINK_BUTTON_CLASS_NAME}
                    >
                      Despachar
                    </button>
                  </RequireRole>
                )
              }
            />

            {pendingAction?.kind === 'confirm' && (
              <ConfirmDialog
                title="Confirmar orden"
                message="Se reservará el stock de cada línea en el almacén de despacho."
                confirmLabel="Confirmar"
                onConfirm={async () => applyResult(await confirmSalesOrder(salesOrder.id))}
                onClose={closeDialog}
                isSubmitting={isSaving}
                submitError={submitError}
              />
            )}

            {pendingAction?.kind === 'cancel' && (
              <ConfirmDialog
                title="Cancelar orden"
                message="La orden quedará CANCELADA y se liberará el stock reservado pendiente. Esta acción no se puede deshacer."
                confirmLabel="Cancelar orden"
                onConfirm={async () => applyResult(await cancelSalesOrder(salesOrder.id))}
                onClose={closeDialog}
                isSubmitting={isSaving}
                submitError={submitError}
              />
            )}

            {pendingAction?.kind === 'editDate' && (
              <DateDialog
                title="Despacho esperado"
                label="Fecha (vacía para quitarla)"
                initialDate={salesOrder.expectedShipDate}
                onSubmit={async (date) =>
                  applyResult(await updateSalesOrder(salesOrder.id, { expectedShipDate: date }))
                }
                onClose={closeDialog}
                isSaving={isSaving}
                submitError={submitError}
              />
            )}

            {pendingAction?.kind === 'ship' && (
              <QuantityDialog
                title="Despachar mercadería"
                description={`${
                  productNameById.get(pendingAction.line.productId) ?? pendingAction.line.productId
                } - pendiente: ${pendingAction.remaining}`}
                maxQuantity={pendingAction.remaining}
                submitLabel="Despachar"
                onSubmit={async (quantity) =>
                  applyResult(await shipLine(salesOrder.id, pendingAction.line.id, quantity))
                }
                onClose={closeDialog}
                isSaving={isSaving}
                submitError={submitError}
              />
            )}
          </>
        )}
      </ListState>
    </div>
  );
}
