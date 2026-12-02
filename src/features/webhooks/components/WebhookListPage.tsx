import { useState } from 'react';
import { ListState } from '../../../shared/components/ListState';
import { OneTimeSecretDialog } from '../../../shared/components/OneTimeSecretDialog';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import {
  LINK_BUTTON_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { useWebhookMutations } from '../hooks/useWebhookMutations';
import { useWebhookSubscriptions } from '../hooks/useWebhookSubscriptions';
import {
  WEBHOOK_EVENT_TYPE_LABELS,
  type CreatedWebhookSubscription,
  type WebhookSubscription,
} from '../types/webhookSubscription';
import { WebhookFormDialog, type WebhookFormValues } from './WebhookFormDialog';

/** ADMIN only - the API's 14-webhooks spec. */
export function WebhookListPage() {
  const { data, isLoading, error, page, setPage, refetch } = useWebhookSubscriptions();
  const { createSubscription, updateSubscription, isSaving, error: mutationError, clearError } =
    useWebhookMutations();
  const [editingSubscription, setEditingSubscription] = useState<WebhookSubscription | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [createdSubscription, setCreatedSubscription] =
    useState<CreatedWebhookSubscription | null>(null);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
    setEditingSubscription(null);
  }

  async function handleSubmit(values: WebhookFormValues) {
    if (editingSubscription) {
      const result = await updateSubscription(editingSubscription.id, values);
      if (result.succeeded) {
        closeDialog();
        refetch();
      }
      return;
    }

    const result = await createSubscription({ url: values.url, eventTypes: values.eventTypes });
    if (result.succeeded) {
      closeDialog();
      setCreatedSubscription(result.value);
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Webhooks"
        actions={
          <button
            type="button"
            onClick={() => setIsCreatingNew(true)}
            className={PRIMARY_BUTTON_CLASS_NAME}
          >
            Nuevo webhook
          </button>
        }
      />

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando webhooks..."
        emptyMessage="No hay suscripciones de webhook."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>URL</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Eventos</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Estado</th>
                  <th className={TABLE_CELL_CLASS_NAME} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((subscription) => (
                  <tr key={subscription.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} break-all font-mono text-xs text-text`}>
                      {subscription.url}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {subscription.eventTypes
                        .map((eventType) => WEBHOOK_EVENT_TYPE_LABELS[eventType])
                        .join(', ')}
                    </td>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <StatusBadge
                        label={subscription.enabled ? 'Habilitado' : 'Deshabilitado'}
                        tone={subscription.enabled ? 'success' : 'neutral'}
                      />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                      <button
                        type="button"
                        onClick={() => setEditingSubscription(subscription)}
                        className={LINK_BUTTON_CLASS_NAME}
                      >
                        Editar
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

      {(isCreatingNew || editingSubscription) && (
        <WebhookFormDialog
          subscription={editingSubscription}
          onSubmit={handleSubmit}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}

      {createdSubscription && (
        <OneTimeSecretDialog
          title="Webhook creado"
          description="Secreto para verificar la firma de cada entrega a tu endpoint."
          secret={createdSubscription.secret}
          onClose={() => setCreatedSubscription(null)}
        />
      )}
    </div>
  );
}
