import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import type { Category } from '../../categories/types/category';
import { UNIT_OF_MEASURE_LABELS, type Product } from '../types/product';

const NAME_MAX_LENGTH = 200;

const productEditSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es obligatorio.')
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres.`),
  description: z.string().optional(),
  categoryId: z.string().min(1, 'Selecciona una categoría.'),
  active: z.boolean(),
});

export type ProductEditFormValues = z.infer<typeof productEditSchema>;

interface ProductEditDialogProps {
  product: Product;
  categoryOptions: Category[];
  onSubmit: (values: ProductEditFormValues) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function ProductEditDialog({
  product,
  categoryOptions,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: ProductEditDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductEditFormValues>({
    resolver: zodResolver(productEditSchema),
    defaultValues: {
      name: product.name,
      description: product.description ?? '',
      categoryId: product.categoryId,
      active: product.active,
    },
  });

  return (
    <Dialog title="Editar producto">
      <p className="mb-4 text-sm text-text-muted">
        SKU <span className="font-medium text-text">{product.sku}</span> ·{' '}
        {UNIT_OF_MEASURE_LABELS[product.unitOfMeasure]} (no editables)
      </p>
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({ ...values, description: values.description || undefined }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="Nombre" htmlFor="product-edit-name" error={errors.name?.message}>
          <input
            id="product-edit-name"
            type="text"
            {...register('name')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Descripción (opcional)" htmlFor="product-edit-description">
          <input
            id="product-edit-description"
            type="text"
            {...register('description')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField
          label="Categoría"
          htmlFor="product-edit-category"
          error={errors.categoryId?.message}
        >
          <select id="product-edit-category" {...register('categoryId')} className={INPUT_CLASS_NAME}>
            {categoryOptions.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </FormField>
        <label className="flex items-center gap-2 text-sm text-text">
          <input type="checkbox" {...register('active')} className="h-4 w-4" />
          Activo
        </label>
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
