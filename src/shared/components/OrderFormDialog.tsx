import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import {
  DANGER_BUTTON_CLASS_NAME,
  INPUT_CLASS_NAME,
  SECONDARY_BUTTON_CLASS_NAME,
} from '../styles/classNames';
import type { OrderDraft } from '../types/orderDraft';
import { formatMoney } from '../utils/format';
import { linesTotal } from '../utils/orderMath';
import {
  moneySchema,
  optionalTextSchema,
  positiveIntegerSchema,
  requiredSelectionSchema,
} from '../utils/validation';
import { Dialog } from './Dialog';
import { DialogActions } from './DialogActions';
import { FormField } from './FormField';
import { InlineMessage } from './InlineMessage';
import { OptionSelect, type SelectOption } from './OptionSelect';

const orderFormSchema = z.object({
  counterpartyId: requiredSelectionSchema('Selecciona una opción.'),
  warehouseId: requiredSelectionSchema('Selecciona un almacén.'),
  date: optionalTextSchema,
  lines: z
    .array(
      z.object({
        productId: requiredSelectionSchema('Selecciona un producto.'),
        quantityOrdered: positiveIntegerSchema,
        unitAmount: moneySchema,
      }),
    )
    .min(1, 'Agrega al menos una línea.'),
});

type OrderFormValues = z.infer<typeof orderFormSchema>;

const EMPTY_LINE = { productId: '', quantityOrdered: 1, unitAmount: 0 };

export interface OrderFormLabels {
  title: string;
  counterparty: string;
  counterpartyPlaceholder: string;
  warehouse: string;
  date: string;
  unitAmount: string;
}

interface OrderFormDialogProps {
  labels: OrderFormLabels;
  counterpartyOptions: SelectOption[];
  warehouseOptions: SelectOption[];
  productOptions: SelectOption[];
  onSubmit: (draft: OrderDraft) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

/** The header + dynamic lines form shared by purchase and sales orders. */
export function OrderFormDialog({
  labels,
  counterpartyOptions,
  warehouseOptions,
  productOptions,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: OrderFormDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: { counterpartyId: '', warehouseId: '', date: '', lines: [EMPTY_LINE] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'lines' });
  const watchedLines = useWatch({ control, name: 'lines' });
  const total = linesTotal(
    watchedLines.map((line) => ({
      quantity: Number.isFinite(line.quantityOrdered) ? line.quantityOrdered : 0,
      unitAmount: Number.isFinite(line.unitAmount) ? line.unitAmount : 0,
    })),
  );

  return (
    <Dialog title={labels.title} wide>
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({
            counterpartyId: values.counterpartyId,
            warehouseId: values.warehouseId,
            date: values.date || undefined,
            lines: values.lines,
          }),
        )}
        className="flex flex-col gap-4"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <FormField
            label={labels.counterparty}
            htmlFor="order-counterparty"
            error={errors.counterpartyId?.message}
          >
            <OptionSelect
              id="order-counterparty"
              placeholder={labels.counterpartyPlaceholder}
              options={counterpartyOptions}
              {...register('counterpartyId')}
            />
          </FormField>
          <FormField label={labels.warehouse} htmlFor="order-warehouse" error={errors.warehouseId?.message}>
            <OptionSelect
              id="order-warehouse"
              placeholder="Selecciona un almacén"
              options={warehouseOptions}
              {...register('warehouseId')}
            />
          </FormField>
          <FormField label={labels.date} htmlFor="order-date">
            <input id="order-date" type="date" {...register('date')} className={INPUT_CLASS_NAME} />
          </FormField>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-text">Líneas</p>
          {fields.map((field, index) => {
            const lineErrors = errors.lines?.[index];
            return (
              <div key={field.id} className="grid items-start gap-2 md:grid-cols-6">
                <div className="flex flex-col gap-1 md:col-span-3">
                  <OptionSelect
                    aria-label={`Producto de la línea ${index + 1}`}
                    placeholder="Selecciona un producto"
                    options={productOptions}
                    {...register(`lines.${index}.productId`)}
                  />
                  {lineErrors?.productId && (
                    <InlineMessage message={lineErrors.productId.message ?? ''} tone="danger" />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <input
                    aria-label={`Cantidad de la línea ${index + 1}`}
                    type="number"
                    min={1}
                    placeholder="Cantidad"
                    {...register(`lines.${index}.quantityOrdered`, { valueAsNumber: true })}
                    className={INPUT_CLASS_NAME}
                  />
                  {lineErrors?.quantityOrdered && (
                    <InlineMessage message={lineErrors.quantityOrdered.message ?? ''} tone="danger" />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <input
                    aria-label={`${labels.unitAmount} de la línea ${index + 1}`}
                    type="number"
                    min={0}
                    step="0.01"
                    placeholder={labels.unitAmount}
                    {...register(`lines.${index}.unitAmount`, { valueAsNumber: true })}
                    className={INPUT_CLASS_NAME}
                  />
                  {lineErrors?.unitAmount && (
                    <InlineMessage message={lineErrors.unitAmount.message ?? ''} tone="danger" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                  className={DANGER_BUTTON_CLASS_NAME}
                >
                  Quitar
                </button>
              </div>
            );
          })}
          {errors.lines?.root && <InlineMessage message={errors.lines.root.message ?? ''} tone="danger" />}
          <div className="flex items-center justify-between gap-2">
            <button type="button" onClick={() => append(EMPTY_LINE)} className={SECONDARY_BUTTON_CLASS_NAME}>
              Agregar línea
            </button>
            <p className="text-sm text-text">
              Total: <span className="font-semibold">{formatMoney(total)}</span>
            </p>
          </div>
        </div>

        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
