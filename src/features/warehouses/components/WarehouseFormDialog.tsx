import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import type { Warehouse } from '../types/warehouse';

const NAME_MAX_LENGTH = 200;

const warehouseFormSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es obligatorio.')
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres.`),
  address: z.string().optional(),
  active: z.boolean(),
});

export type WarehouseFormValues = z.infer<typeof warehouseFormSchema>;

interface WarehouseFormDialogProps {
  warehouse: Warehouse | null;
  onSubmit: (values: WarehouseFormValues) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function WarehouseFormDialog({
  warehouse,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: WarehouseFormDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WarehouseFormValues>({
    resolver: zodResolver(warehouseFormSchema),
    defaultValues: {
      name: warehouse?.name ?? '',
      address: warehouse?.address ?? '',
      active: warehouse?.active ?? true,
    },
  });

  return (
    <Dialog title={warehouse ? 'Editar almacén' : 'Nuevo almacén'}>
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({ ...values, address: values.address || undefined }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="Nombre" htmlFor="warehouse-name" error={errors.name?.message}>
          <input id="warehouse-name" type="text" {...register('name')} className={INPUT_CLASS_NAME} />
        </FormField>
        <FormField label="Dirección (opcional)" htmlFor="warehouse-address">
          <input
            id="warehouse-address"
            type="text"
            {...register('address')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        {warehouse && (
          <label className="flex items-center gap-2 text-sm text-text">
            <input type="checkbox" {...register('active')} className="h-4 w-4" />
            Activo
          </label>
        )}
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
