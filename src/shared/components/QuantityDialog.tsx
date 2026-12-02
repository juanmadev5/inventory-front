import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { INPUT_CLASS_NAME } from '../styles/classNames';
import { positiveIntegerSchema } from '../utils/validation';
import { Dialog } from './Dialog';
import { DialogActions } from './DialogActions';
import { FormField } from './FormField';

interface QuantityDialogProps {
  title: string;
  description: string;
  maxQuantity: number;
  submitLabel: string;
  onSubmit: (quantity: number) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

/** Asks for one quantity up to a maximum - receiving or shipping part of an order line. */
export function QuantityDialog({
  title,
  description,
  maxQuantity,
  submitLabel,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: QuantityDialogProps) {
  const quantityFormSchema = z.object({
    quantity: positiveIntegerSchema.max(maxQuantity, `Máximo ${maxQuantity}.`),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof quantityFormSchema>>({
    resolver: zodResolver(quantityFormSchema),
    defaultValues: { quantity: maxQuantity },
  });

  return (
    <Dialog title={title}>
      <form
        onSubmit={handleSubmit((values) => onSubmit(values.quantity))}
        className="flex flex-col gap-4"
      >
        <p className="text-sm text-text-muted">{description}</p>
        <FormField label="Cantidad" htmlFor="line-quantity" error={errors.quantity?.message}>
          <input
            id="line-quantity"
            type="number"
            min={1}
            max={maxQuantity}
            {...register('quantity', { valueAsNumber: true })}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <DialogActions
          onCancel={onClose}
          isSubmitting={isSaving}
          submitError={submitError}
          submitLabel={submitLabel}
        />
      </form>
    </Dialog>
  );
}
