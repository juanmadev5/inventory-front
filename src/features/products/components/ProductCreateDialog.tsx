import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import { labelsToSelectOptions, toSelectOptions } from '../../../shared/utils/options';
import type { Category } from '../../categories/types/category';
import { UNIT_OF_MEASURE_LABELS, UnitOfMeasure } from '../types/product';

const SKU_MAX_LENGTH = 64;
const NAME_MAX_LENGTH = 200;

const productCreateSchema = z.object({
  sku: z
    .string()
    .min(1, 'El SKU es obligatorio.')
    .max(SKU_MAX_LENGTH, `Máximo ${SKU_MAX_LENGTH} caracteres.`),
  name: z
    .string()
    .min(1, 'El nombre es obligatorio.')
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres.`),
  description: z.string().optional(),
  categoryId: z.string().min(1, 'Selecciona una categoría.'),
  unitOfMeasure: z.enum(UnitOfMeasure),
});

export type ProductCreateFormValues = z.infer<typeof productCreateSchema>;

interface ProductCreateDialogProps {
  categoryOptions: Category[];
  onSubmit: (values: ProductCreateFormValues) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function ProductCreateDialog({
  categoryOptions,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: ProductCreateDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductCreateFormValues>({
    resolver: zodResolver(productCreateSchema),
    defaultValues: { unitOfMeasure: UnitOfMeasure.Each },
  });

  return (
    <Dialog title="Nuevo producto">
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({ ...values, description: values.description || undefined }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="SKU" htmlFor="product-sku" error={errors.sku?.message}>
          <input id="product-sku" type="text" {...register('sku')} className={INPUT_CLASS_NAME} />
        </FormField>
        <FormField label="Nombre" htmlFor="product-name" error={errors.name?.message}>
          <input id="product-name" type="text" {...register('name')} className={INPUT_CLASS_NAME} />
        </FormField>
        <FormField label="Descripción (opcional)" htmlFor="product-description">
          <input
            id="product-description"
            type="text"
            {...register('description')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Categoría" htmlFor="product-category" error={errors.categoryId?.message}>
          <OptionSelect
            id="product-category"
            placeholder="Selecciona una categoría"
            options={toSelectOptions(categoryOptions, (category) => category.name)}
            {...register('categoryId')}
          />
        </FormField>
        <FormField label="Unidad de medida" htmlFor="product-unit">
          <select id="product-unit" {...register('unitOfMeasure')} className={INPUT_CLASS_NAME}>
            {labelsToSelectOptions(UNIT_OF_MEASURE_LABELS).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
