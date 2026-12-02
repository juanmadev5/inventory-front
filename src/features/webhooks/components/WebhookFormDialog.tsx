import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { InlineMessage } from '../../../shared/components/InlineMessage';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import {
  WEBHOOK_EVENT_TYPE_LABELS,
  WebhookEventType,
  type WebhookSubscription,
} from '../types/webhookSubscription';

const URL_MAX_LENGTH = 2048;

const webhookFormSchema = z.object({
  url: z
    .url({ protocol: /^https?$/, error: 'Ingresa una URL http(s) válida.' })
    .max(URL_MAX_LENGTH, `Máximo ${URL_MAX_LENGTH} caracteres.`),
  eventTypes: z
    .array(z.enum(Object.values(WebhookEventType)))
    .min(1, 'Selecciona al menos un evento.'),
  enabled: z.boolean(),
});

export type WebhookFormValues = z.infer<typeof webhookFormSchema>;

interface WebhookFormDialogProps {
  subscription: WebhookSubscription | null;
  onSubmit: (values: WebhookFormValues) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function WebhookFormDialog({
  subscription,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: WebhookFormDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<WebhookFormValues>({
    resolver: zodResolver(webhookFormSchema),
    defaultValues: {
      url: subscription?.url ?? '',
      eventTypes: subscription?.eventTypes ?? [],
      enabled: subscription?.enabled ?? true,
    },
  });

  return (
    <Dialog title={subscription ? 'Editar webhook' : 'Nuevo webhook'}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormField label="URL de destino" htmlFor="webhook-url" error={errors.url?.message}>
          <input
            id="webhook-url"
            type="url"
            placeholder="https://"
            {...register('url')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>

        <fieldset className="flex flex-col gap-1">
          <legend className="text-sm font-medium text-text">Eventos</legend>
          <Controller
            control={control}
            name="eventTypes"
            render={({ field }) => (
              <div className="flex flex-col gap-1">
                {Object.values(WebhookEventType).map((eventType) => (
                  <label key={eventType} className="flex items-center gap-2 text-sm text-text">
                    <input
                      type="checkbox"
                      checked={field.value.includes(eventType)}
                      onChange={(event) =>
                        field.onChange(
                          event.target.checked
                            ? [...field.value, eventType]
                            : field.value.filter((selected) => selected !== eventType),
                        )
                      }
                      className="h-4 w-4"
                    />
                    {WEBHOOK_EVENT_TYPE_LABELS[eventType]}
                  </label>
                ))}
              </div>
            )}
          />
          {errors.eventTypes && (
            <InlineMessage message={errors.eventTypes.message ?? ''} tone="danger" />
          )}
        </fieldset>

        {subscription && (
          <label className="flex items-center gap-2 text-sm text-text">
            <input type="checkbox" {...register('enabled')} className="h-4 w-4" />
            Habilitado
          </label>
        )}

        {!subscription && (
          <p className="text-sm text-text-muted">
            Se generará un secreto de firma que verás una sola vez.
          </p>
        )}

        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
