import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { OptionSelect, type SelectOption } from '../../../shared/components/OptionSelect';
import { useAuth } from '../../../shared/hooks/useAuth';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import { localDateTimeToIso } from '../../../shared/utils/format';
import { labelsToSelectOptions } from '../../../shared/utils/options';
import {
  blankToUndefined,
  optionalTextSchema,
  positiveIntegerSchema,
  requiredSelectionSchema,
} from '../../../shared/utils/validation';
import {
  SINGLE_MOVEMENT_TYPES,
  STOCK_MOVEMENT_TYPE_LABELS,
  type CreateStockMovementInput,
  type SingleMovementType,
} from '../types/stockMovement';
import { requiredRoleForMovementType } from '../utils/movementRules';

const movementFormSchema = z.object({
  productId: requiredSelectionSchema('Selecciona un producto.'),
  warehouseId: requiredSelectionSchema('Selecciona un almacén.'),
  type: requiredSelectionSchema('Selecciona un tipo.'),
  quantity: positiveIntegerSchema,
  reference: optionalTextSchema,
  occurredAt: optionalTextSchema,
});

type MovementFormValues = z.infer<typeof movementFormSchema>;

interface StockMovementFormDialogProps {
  productOptions: SelectOption[];
  warehouseOptions: SelectOption[];
  onSubmit: (input: CreateStockMovementInput) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function StockMovementFormDialog({
  productOptions,
  warehouseOptions,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: StockMovementFormDialogProps) {
  const { hasRole } = useAuth();
  const allowedTypes = SINGLE_MOVEMENT_TYPES.filter((type) =>
    hasRole(requiredRoleForMovementType(type)),
  );
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MovementFormValues>({ resolver: zodResolver(movementFormSchema) });

  return (
    <Dialog title="Registrar movimiento">
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({
            productId: values.productId,
            warehouseId: values.warehouseId,
            type: values.type as SingleMovementType,
            quantity: values.quantity,
            reference: blankToUndefined(values.reference),
            occurredAt: localDateTimeToIso(values.occurredAt),
          }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="Producto" htmlFor="movement-product" error={errors.productId?.message}>
          <OptionSelect
            id="movement-product"
            placeholder="Selecciona un producto"
            options={productOptions}
            {...register('productId')}
          />
        </FormField>
        <FormField label="Almacén" htmlFor="movement-warehouse" error={errors.warehouseId?.message}>
          <OptionSelect
            id="movement-warehouse"
            placeholder="Selecciona un almacén"
            options={warehouseOptions}
            {...register('warehouseId')}
          />
        </FormField>
        <FormField label="Tipo" htmlFor="movement-type" error={errors.type?.message}>
          <OptionSelect
            id="movement-type"
            placeholder="Selecciona un tipo"
            options={labelsToSelectOptions(STOCK_MOVEMENT_TYPE_LABELS, allowedTypes)}
            {...register('type')}
          />
        </FormField>
        <FormField label="Cantidad" htmlFor="movement-quantity" error={errors.quantity?.message}>
          <input
            id="movement-quantity"
            type="number"
            min={1}
            {...register('quantity', { valueAsNumber: true })}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Referencia (opcional)" htmlFor="movement-reference">
          <input
            id="movement-reference"
            type="text"
            {...register('reference')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Fecha (opcional, por defecto ahora)" htmlFor="movement-occurred-at">
          <input
            id="movement-occurred-at"
            type="datetime-local"
            {...register('occurredAt')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
