import { PRIMARY_BUTTON_CLASS_NAME, SECONDARY_BUTTON_CLASS_NAME } from '../styles/classNames';
import { InlineMessage } from './InlineMessage';

interface DialogActionsProps {
  onCancel: () => void;
  isSubmitting: boolean;
  submitError: string | null;
  submitLabel?: string;
}

/** The error line plus Cancel/Submit row closing every form dialog. */
export function DialogActions({
  onCancel,
  isSubmitting,
  submitError,
  submitLabel = 'Guardar',
}: DialogActionsProps) {
  return (
    <>
      {submitError && <InlineMessage message={submitError} tone="danger" />}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={SECONDARY_BUTTON_CLASS_NAME}>
          Cancelar
        </button>
        <button type="submit" disabled={isSubmitting} className={PRIMARY_BUTTON_CLASS_NAME}>
          {submitLabel}
        </button>
      </div>
    </>
  );
}
