import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { OptionSelect, type SelectOption } from '../../../shared/components/OptionSelect';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import { localDateTimeToIso } from '../../../shared/utils/format';
import {
  blankToUndefined,
  optionalTextSchema,
  positiveIntegerSchema,
  requiredSelectionSchema,
} from '../../../shared/utils/validation';
import type { CreateStockTransferInput } from '../types/stockMovement';

const transferFormSchema = z
  .object({
    productId: requiredSelectionSchema('Selecciona un producto.'),
    sourceWarehouseId: requiredSelectionSchema('Selecciona el almacén de origen.'),
    destinationWarehouseId: requiredSelectionSchema('Selecciona el almacén de destino.'),
    quantity: positiveIntegerSchema,
    reference: optionalTextSchema,
    occurredAt: optionalTextSchema,
  })
  .refine((values) => values.sourceWarehouseId !== values.destinationWarehouseId, {
    message: 'El destino debe ser distinto del origen.',
    path: ['destinationWarehouseId'],
  });

type TransferFormValues = z.infer<typeof transferFormSchema>;

interface StockTransferDialogProps {
  productOptions: SelectOption[];
  warehouseOptions: SelectOption[];
  onSubmit: (input: CreateStockTransferInput) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function StockTransferDialog({
  productOptions,
  warehouseOptions,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: StockTransferDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TransferFormValues>({ resolver: zodResolver(transferFormSchema) });

  return (
    <Dialog title="Transferir entre almacenes">
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({
            productId: values.productId,
            sourceWarehouseId: values.sourceWarehouseId,
            destinationWarehouseId: values.destinationWarehouseId,
            quantity: values.quantity,
            reference: blankToUndefined(values.reference),
            occurredAt: localDateTimeToIso(values.occurredAt),
          }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="Producto" htmlFor="transfer-product" error={errors.productId?.message}>
          <OptionSelect
            id="transfer-product"
            placeholder="Selecciona un producto"
            options={productOptions}
            {...register('productId')}
          />
        </FormField>
        <FormField
          label="Almacén de origen"
          htmlFor="transfer-source"
          error={errors.sourceWarehouseId?.message}
        >
          <OptionSelect
            id="transfer-source"
            placeholder="Selecciona un almacén"
            options={warehouseOptions}
            {...register('sourceWarehouseId')}
          />
        </FormField>
        <FormField
          label="Almacén de destino"
          htmlFor="transfer-destination"
          error={errors.destinationWarehouseId?.message}
        >
          <OptionSelect
            id="transfer-destination"
            placeholder="Selecciona un almacén"
            options={warehouseOptions}
            {...register('destinationWarehouseId')}
          />
        </FormField>
        <FormField label="Cantidad" htmlFor="transfer-quantity" error={errors.quantity?.message}>
          <input
            id="transfer-quantity"
            type="number"
            min={1}
            {...register('quantity', { valueAsNumber: true })}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Referencia (opcional)" htmlFor="transfer-reference">
          <input
            id="transfer-reference"
            type="text"
            {...register('reference')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Fecha (opcional, por defecto ahora)" htmlFor="transfer-occurred-at">
          <input
            id="transfer-occurred-at"
            type="datetime-local"
            {...register('occurredAt')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <DialogActions
          onCancel={onClose}
          isSubmitting={isSaving}
          submitError={submitError}
          submitLabel="Transferir"
        />
      </form>
    </Dialog>
  );
}
