import { useForm } from 'react-hook-form';
import { INPUT_CLASS_NAME } from '../styles/classNames';
import { Dialog } from './Dialog';
import { DialogActions } from './DialogActions';
import { FormField } from './FormField';

interface DateDialogProps {
  title: string;
  label: string;
  initialDate: string | null;
  onSubmit: (date: string | null) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

/** Edits one optional `format: date` value - an order's expected delivery/ship date. */
export function DateDialog({
  title,
  label,
  initialDate,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: DateDialogProps) {
  const { register, handleSubmit } = useForm<{ date: string }>({
    defaultValues: { date: initialDate ?? '' },
  });

  return (
    <Dialog title={title}>
      <form
        onSubmit={handleSubmit((values) => onSubmit(values.date || null))}
        className="flex flex-col gap-4"
      >
        <FormField label={label} htmlFor="order-date-edit">
          <input id="order-date-edit" type="date" {...register('date')} className={INPUT_CLASS_NAME} />
        </FormField>
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
