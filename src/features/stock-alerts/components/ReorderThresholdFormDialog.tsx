import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { DetailField } from '../../../shared/components/DetailField';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { OptionSelect, type SelectOption } from '../../../shared/components/OptionSelect';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import { nonNegativeIntegerSchema, positiveIntegerSchema } from '../../../shared/utils/validation';
import type { CreateReorderThresholdInput, ReorderThreshold } from '../types/stockAlert';

const thresholdFormSchema = z.object({
  productId: z.string(),
  warehouseId: z.string(),
  reorderPoint: nonNegativeIntegerSchema,
  reorderQuantity: positiveIntegerSchema,
});

type ThresholdFormValues = z.infer<typeof thresholdFormSchema>;

interface ReorderThresholdFormDialogProps {
  threshold: ReorderThreshold | null;
  productOptions: SelectOption[];
  warehouseOptions: SelectOption[];
  productNameById: Map<string, string>;
  warehouseNameById: Map<string, string>;
  onSubmit: (input: CreateReorderThresholdInput) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

/** Product and warehouse are fixed once created - only the two quantities are editable. */
export function ReorderThresholdFormDialog({
  threshold,
  productOptions,
  warehouseOptions,
  productNameById,
  warehouseNameById,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: ReorderThresholdFormDialogProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ThresholdFormValues>({
    resolver: zodResolver(thresholdFormSchema),
    defaultValues: {
      productId: threshold?.productId ?? '',
      warehouseId: threshold?.warehouseId ?? '',
      reorderPoint: threshold?.reorderPoint ?? 0,
      reorderQuantity: threshold?.reorderQuantity ?? 1,
    },
  });

  async function submit(values: ThresholdFormValues) {
    if (!values.productId) {
      setError('productId', { message: 'Selecciona un producto.' });
      return;
    }
    if (!values.warehouseId) {
      setError('warehouseId', { message: 'Selecciona un almacén.' });
      return;
    }
    await onSubmit(values);
  }

  return (
    <Dialog title={threshold ? 'Editar umbral de reorden' : 'Nuevo umbral de reorden'}>
      <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
        {threshold ? (
          <dl className="grid gap-3 md:grid-cols-2">
            <DetailField label="Producto">
              {productNameById.get(threshold.productId) ?? threshold.productId}
            </DetailField>
            <DetailField label="Almacén">
              {warehouseNameById.get(threshold.warehouseId) ?? threshold.warehouseId}
            </DetailField>
          </dl>
        ) : (
          <>
            <FormField label="Producto" htmlFor="threshold-product" error={errors.productId?.message}>
              <OptionSelect
                id="threshold-product"
                placeholder="Selecciona un producto"
                options={productOptions}
                {...register('productId')}
              />
            </FormField>
            <FormField
              label="Almacén"
              htmlFor="threshold-warehouse"
              error={errors.warehouseId?.message}
            >
              <OptionSelect
                id="threshold-warehouse"
                placeholder="Selecciona un almacén"
                options={warehouseOptions}
                {...register('warehouseId')}
              />
            </FormField>
          </>
        )}
        <FormField
          label="Punto de reorden (alerta al llegar a este stock)"
          htmlFor="threshold-point"
          error={errors.reorderPoint?.message}
        >
          <input
            id="threshold-point"
            type="number"
            min={0}
            {...register('reorderPoint', { valueAsNumber: true })}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField
          label="Cantidad sugerida de reorden"
          htmlFor="threshold-quantity"
          error={errors.reorderQuantity?.message}
        >
          <input
            id="threshold-quantity"
            type="number"
            min={1}
            {...register('reorderQuantity', { valueAsNumber: true })}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
