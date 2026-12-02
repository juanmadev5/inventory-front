import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';
import { DetailField } from '../../../shared/components/DetailField';
import { InlineMessage } from '../../../shared/components/InlineMessage';
import { ListState } from '../../../shared/components/ListState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { RequireRole } from '../../../shared/components/RequireRole';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { ROUTES } from '../../../shared/config/routes';
import { useAuth } from '../../../shared/hooks/useAuth';
import type { ActionResult } from '../../../shared/hooks/useAsyncAction';
import {
  DANGER_BUTTON_CLASS_NAME,
  LINK_BUTTON_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { Role } from '../../../shared/types/role';
import { formatOptional, shortId, toNameMap } from '../../../shared/utils/format';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { useCycleCount } from '../hooks/useCycleCount';
import { useCycleCountMutations } from '../hooks/useCycleCountMutations';
import {
  CYCLE_COUNT_SCOPE_LABELS,
  CYCLE_COUNT_STATUS_LABELS,
  CYCLE_COUNT_STATUS_TONES,
  type CycleCount,
} from '../types/cycleCount';
import { canApproveCycleCount, countedLineCount, isCycleCountOpen } from '../utils/cycleCountRules';
import { CountLineInput } from './CountLineInput';
import { ProductLabel } from '../../../shared/components/ProductLabel';

type PendingAction = 'approve' | 'cancel';

export function CycleCountDetailPage() {
  const { cycleCountId = '' } = useParams();
  const { hasRole } = useAuth();
  const { data: cycleCount, isLoading, error, setData } = useCycleCount(cycleCountId);
  const {
    recordCount,
    approveCycleCount,
    cancelCycleCount,
    isSaving,
    error: mutationError,
    clearError,
  } = useCycleCountMutations();
  const warehouses = useWarehouseOptions();
  const products = useProductOptions();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);
  const productNameById = toNameMap(products, formatProductLabel);

  function closeDialog() {
    clearError();
    setPendingAction(null);
  }

  function applyResult(result: ActionResult<CycleCount>) {
    if (result.succeeded) {
      setData(result.value);
      closeDialog();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to={ROUTES.cycleCounts} className={LINK_BUTTON_CLASS_NAME}>
        ← Conteos cíclicos
      </Link>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={false}
        loadingMessage="Cargando conteo..."
        emptyMessage=""
      >
        {cycleCount && (
          <>
            <PageHeader
              title={`Conteo cíclico #${shortId(cycleCount.id)}`}
              actions={
                isCycleCountOpen(cycleCount.status) && (
                  <>
                    <RequireRole role={Role.Staff}>
                      <button
                        type="button"
                        onClick={() => setPendingAction('cancel')}
                        className={DANGER_BUTTON_CLASS_NAME}
                      >
                        Cancelar conteo
                      </button>
                    </RequireRole>
                    <RequireRole role={Role.Manager}>
                      <button
                        type="button"
                        onClick={() => setPendingAction('approve')}
                        disabled={!canApproveCycleCount(cycleCount.status, cycleCount.lines)}
                        title="Todas las líneas deben estar contadas"
                        className={PRIMARY_BUTTON_CLASS_NAME}
                      >
                        Aprobar
                      </button>
                    </RequireRole>
                  </>
                )
              }
            />

            <dl className="grid gap-4 rounded-md border border-border bg-surface p-4 md:grid-cols-4">
              <DetailField label="Estado">
                <StatusBadge
                  label={CYCLE_COUNT_STATUS_LABELS[cycleCount.status]}
                  tone={CYCLE_COUNT_STATUS_TONES[cycleCount.status]}
                />
              </DetailField>
              <DetailField label="Almacén">
                {warehouseNameById.get(cycleCount.warehouseId) ?? cycleCount.warehouseId}
              </DetailField>
              <DetailField label="Alcance">{CYCLE_COUNT_SCOPE_LABELS[cycleCount.scope]}</DetailField>
              <DetailField label="Progreso">
                {countedLineCount(cycleCount.lines)} / {cycleCount.lines.length} líneas contadas
              </DetailField>
            </dl>

            {mutationError && pendingAction === null && (
              <InlineMessage message={mutationError.message} tone="danger" />
            )}

            {cycleCount.lines.length === 0 ? (
              <InlineMessage message="Este conteo no tiene líneas." />
            ) : (
              <div className={TABLE_WRAPPER_CLASS_NAME}>
                <table className={TABLE_CLASS_NAME}>
                  <thead className={TABLE_HEAD_CLASS_NAME}>
                    <tr>
                      <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
                      <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Cantidad contada</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cycleCount.lines.map((line) => {
                      const productLabel = productNameById.get(line.productId) ?? line.productId;
                      return (
                        <tr key={line.id} className={TABLE_ROW_CLASS_NAME}>
                          <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                            <ProductLabel label={productLabel} />
                          </td>
                          <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                            {isCycleCountOpen(cycleCount.status) && hasRole(Role.Staff) ? (
                              <CountLineInput
                                productLabel={productLabel}
                                countedQuantity={line.countedQuantity}
                                isSaving={isSaving}
                                onSave={async (countedQuantity) =>
                                  applyResult(
                                    await recordCount(cycleCount.id, line.id, countedQuantity),
                                  )
                                }
                              />
                            ) : (
                              formatOptional(line.countedQuantity)
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {pendingAction === 'approve' && (
              <ConfirmDialog
                title="Aprobar conteo"
                message="Se registrará un ajuste por cada línea cuya cantidad contada difiera del stock actual del sistema."
                confirmLabel="Aprobar"
                onConfirm={async () => applyResult(await approveCycleCount(cycleCount.id))}
                onClose={closeDialog}
                isSubmitting={isSaving}
                submitError={mutationError?.message ?? null}
              />
            )}

            {pendingAction === 'cancel' && (
              <ConfirmDialog
                title="Cancelar conteo"
                message="El conteo se descartará sin registrar ningún ajuste."
                confirmLabel="Cancelar conteo"
                onConfirm={async () => applyResult(await cancelCycleCount(cycleCount.id))}
                onClose={closeDialog}
                isSubmitting={isSaving}
                submitError={mutationError?.message ?? null}
              />
            )}
          </>
        )}
      </ListState>
    </div>
  );
}
