import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { InlineMessage } from '../../../shared/components/InlineMessage';
import { OptionSelect, type SelectOption } from '../../../shared/components/OptionSelect';
import { requiredSelectionSchema } from '../../../shared/utils/validation';
import {
  CYCLE_COUNT_SCOPE_LABELS,
  CycleCountScope,
  type CreateCycleCountInput,
} from '../types/cycleCount';

const cycleCountFormSchema = z
  .object({
    warehouseId: requiredSelectionSchema('Selecciona un almacén.'),
    scope: z.enum([CycleCountScope.Full, CycleCountScope.Selection]),
    productIds: z.array(z.string()),
  })
  .refine(
    (values) => values.scope === CycleCountScope.Full || values.productIds.length > 0,
    { message: 'Selecciona al menos un producto.', path: ['productIds'] },
  );

type CycleCountFormValues = z.infer<typeof cycleCountFormSchema>;

interface CycleCountCreateDialogProps {
  warehouseOptions: SelectOption[];
  productOptions: SelectOption[];
  onSubmit: (input: CreateCycleCountInput) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function CycleCountCreateDialog({
  warehouseOptions,
  productOptions,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: CycleCountCreateDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CycleCountFormValues>({
    resolver: zodResolver(cycleCountFormSchema),
    defaultValues: { warehouseId: '', scope: CycleCountScope.Full, productIds: [] },
  });
  const scope = useWatch({ control, name: 'scope' });

  return (
    <Dialog title="Nuevo conteo cíclico">
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({
            warehouseId: values.warehouseId,
            productIds: values.scope === CycleCountScope.Selection ? values.productIds : undefined,
          }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="Almacén" htmlFor="cycle-count-warehouse" error={errors.warehouseId?.message}>
          <OptionSelect
            id="cycle-count-warehouse"
            placeholder="Selecciona un almacén"
            options={warehouseOptions}
            {...register('warehouseId')}
          />
        </FormField>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium text-text">Alcance</legend>
          {Object.values(CycleCountScope).map((scopeOption) => (
            <label key={scopeOption} className="flex items-center gap-2 text-sm text-text">
              <input type="radio" value={scopeOption} {...register('scope')} className="h-4 w-4" />
              {CYCLE_COUNT_SCOPE_LABELS[scopeOption]}
              {scopeOption === CycleCountScope.Full && (
                <span className="text-text-muted">- todo producto con stock en el almacén</span>
              )}
            </label>
          ))}
        </fieldset>

        {scope === CycleCountScope.Selection && (
          <fieldset className="flex flex-col gap-1">
            <legend className="text-sm font-medium text-text">Productos a contar</legend>
            <Controller
              control={control}
              name="productIds"
              render={({ field }) => (
                <div className="flex max-h-60 flex-col gap-1 overflow-y-auto rounded-md border border-border p-2">
                  {productOptions.map((productOption) => (
                    <label
                      key={productOption.value}
                      className="flex items-center gap-2 text-sm text-text"
                    >
                      <input
                        type="checkbox"
                        checked={field.value.includes(productOption.value)}
                        onChange={(event) =>
                          field.onChange(
                            event.target.checked
                              ? [...field.value, productOption.value]
                              : field.value.filter(
                                  (productId) => productId !== productOption.value,
                                ),
                          )
                        }
                        className="h-4 w-4"
                      />
                      {productOption.label}
                    </label>
                  ))}
                </div>
              )}
            />
            {errors.productIds && (
              <InlineMessage message={errors.productIds.message ?? ''} tone="danger" />
            )}
          </fieldset>
        )}

        <DialogActions
          onCancel={onClose}
          isSubmitting={isSaving}
          submitError={submitError}
          submitLabel="Iniciar conteo"
        />
      </form>
    </Dialog>
  );
}
