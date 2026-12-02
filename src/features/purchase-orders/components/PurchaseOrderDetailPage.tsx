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
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useSupplierOptions } from '../../suppliers/hooks/useSupplierOptions';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { usePurchaseOrder } from '../hooks/usePurchaseOrder';
import { usePurchaseOrderMutations } from '../hooks/usePurchaseOrderMutations';
import {
  PURCHASE_ORDER_STATUS_LABELS,
  PURCHASE_ORDER_STATUS_TONES,
  type PurchaseOrder,
} from '../types/purchaseOrder';
import {
  canCancelPurchaseOrder,
  canEditPurchaseOrder,
  canPlacePurchaseOrder,
  canReceivePurchaseOrder,
  purchaseOrderTotal,
} from '../utils/purchaseOrderRules';

type PendingAction =
  | { kind: 'place' }
  | { kind: 'cancel' }
  | { kind: 'editDate' }
  | { kind: 'receive'; line: OrderLineView; remaining: number };

export function PurchaseOrderDetailPage() {
  const { purchaseOrderId = '' } = useParams();
  const { data: purchaseOrder, isLoading, error, setData } = usePurchaseOrder(purchaseOrderId);
  const {
    updatePurchaseOrder,
    placePurchaseOrder,
    cancelPurchaseOrder,
    receiveLine,
    isSaving,
    error: mutationError,
    clearError,
  } = usePurchaseOrderMutations();
  const suppliers = useSupplierOptions();
  const warehouses = useWarehouseOptions();
  const products = useProductOptions();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  const supplierNameById = toNameMap(suppliers, (supplier) => supplier.name);
  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);
  const productNameById = toNameMap(products, formatProductLabel);
  const submitError = mutationError?.message ?? null;

  function closeDialog() {
    clearError();
    setPendingAction(null);
  }

  function applyResult(result: ActionResult<PurchaseOrder>) {
    if (result.succeeded) {
      setData(result.value);
      closeDialog();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to={ROUTES.purchaseOrders} className={LINK_BUTTON_CLASS_NAME}>
        ← Órdenes de compra
      </Link>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={false}
        loadingMessage="Cargando orden de compra..."
        emptyMessage=""
      >
        {purchaseOrder && (
          <>
            <PageHeader
              title={`Orden de compra #${shortId(purchaseOrder.id)}`}
              actions={
                <RequireRole role={Role.Manager}>
                  {canPlacePurchaseOrder(purchaseOrder.status) && (
                    <button
                      type="button"
                      onClick={() => setPendingAction({ kind: 'place' })}
                      className={PRIMARY_BUTTON_CLASS_NAME}
                    >
                      Colocar orden
                    </button>
                  )}
                  {canCancelPurchaseOrder(purchaseOrder.status) && (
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
                  label={PURCHASE_ORDER_STATUS_LABELS[purchaseOrder.status]}
                  tone={PURCHASE_ORDER_STATUS_TONES[purchaseOrder.status]}
                />
              </DetailField>
              <DetailField label="Proveedor">
                {supplierNameById.get(purchaseOrder.supplierId) ?? purchaseOrder.supplierId}
              </DetailField>
              <DetailField label="Almacén de destino">
                {warehouseNameById.get(purchaseOrder.warehouseId) ?? purchaseOrder.warehouseId}
              </DetailField>
              <DetailField label="Entrega esperada">
                <span className="flex items-center gap-2">
                  {formatDate(purchaseOrder.expectedDeliveryDate)}
                  {canEditPurchaseOrder(purchaseOrder.status) && (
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
                <span className="font-semibold">
                  {formatMoney(purchaseOrderTotal(purchaseOrder.lines))}
                </span>
              </DetailField>
            </dl>

            <OrderLinesTable
              lines={purchaseOrder.lines.map((line) => ({
                id: line.id,
                productId: line.productId,
                quantityOrdered: line.quantityOrdered,
                quantityFulfilled: line.quantityReceived,
                unitAmount: line.unitCost,
              }))}
              productNameById={productNameById}
              fulfilledLabel="Recibido"
              unitAmountLabel="Costo unitario"
              renderAction={(line, remaining) =>
                canReceivePurchaseOrder(purchaseOrder.status) &&
                remaining > 0 && (
                  <RequireRole role={Role.Staff}>
                    <button
                      type="button"
                      onClick={() => setPendingAction({ kind: 'receive', line, remaining })}
                      className={LINK_BUTTON_CLASS_NAME}
                    >
                      Recibir
                    </button>
                  </RequireRole>
                )
              }
            />

            {pendingAction?.kind === 'place' && (
              <ConfirmDialog
                title="Colocar orden"
                message="La orden pasará a ORDENADA y ya no podrá editarse."
                confirmLabel="Colocar"
                onConfirm={async () => applyResult(await placePurchaseOrder(purchaseOrder.id))}
                onClose={closeDialog}
                isSubmitting={isSaving}
                submitError={submitError}
              />
            )}

            {pendingAction?.kind === 'cancel' && (
              <ConfirmDialog
                title="Cancelar orden"
                message="La orden quedará CANCELADA. Esta acción no se puede deshacer."
                confirmLabel="Cancelar orden"
                onConfirm={async () => applyResult(await cancelPurchaseOrder(purchaseOrder.id))}
                onClose={closeDialog}
                isSubmitting={isSaving}
                submitError={submitError}
              />
            )}

            {pendingAction?.kind === 'editDate' && (
              <DateDialog
                title="Entrega esperada"
                label="Fecha (vacía para quitarla)"
                initialDate={purchaseOrder.expectedDeliveryDate}
                onSubmit={async (date) =>
                  applyResult(
                    await updatePurchaseOrder(purchaseOrder.id, { expectedDeliveryDate: date }),
                  )
                }
                onClose={closeDialog}
                isSaving={isSaving}
                submitError={submitError}
              />
            )}

            {pendingAction?.kind === 'receive' && (
              <QuantityDialog
                title="Recibir mercadería"
                description={`${
                  productNameById.get(pendingAction.line.productId) ?? pendingAction.line.productId
                } - pendiente: ${pendingAction.remaining}`}
                maxQuantity={pendingAction.remaining}
                submitLabel="Recibir"
                onSubmit={async (quantity) =>
                  applyResult(await receiveLine(purchaseOrder.id, pendingAction.line.id, quantity))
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
