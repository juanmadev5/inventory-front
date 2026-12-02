import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import { toSelectOptions } from '../../../shared/utils/options';
import type { Category } from '../types/category';

const NAME_MAX_LENGTH = 200;

const categoryFormSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es obligatorio.')
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres.`),
  parentCategoryId: z.string().optional(),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;

interface CategoryFormDialogProps {
  category: Category | null;
  categoryOptions: Category[];
  onSubmit: (values: CategoryFormValues) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function CategoryFormDialog({
  category,
  categoryOptions,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: CategoryFormDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: category?.name ?? '',
      parentCategoryId: category?.parentCategoryId ?? '',
    },
  });

  const selectableParents = categoryOptions.filter((candidate) => candidate.id !== category?.id);

  return (
    <Dialog title={category ? 'Editar categoría' : 'Nueva categoría'}>
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({
            name: values.name,
            parentCategoryId: values.parentCategoryId || undefined,
          }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="Nombre" htmlFor="category-name" error={errors.name?.message}>
          <input id="category-name" type="text" {...register('name')} className={INPUT_CLASS_NAME} />
        </FormField>
        <FormField label="Categoría padre (opcional)" htmlFor="category-parent">
          <OptionSelect
            id="category-parent"
            placeholder="Sin categoría padre"
            options={toSelectOptions(selectableParents, (parent) => parent.name)}
            {...register('parentCategoryId')}
          />
        </FormField>
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
