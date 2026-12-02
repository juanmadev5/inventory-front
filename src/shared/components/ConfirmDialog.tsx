import { PRIMARY_BUTTON_CLASS_NAME, SECONDARY_BUTTON_CLASS_NAME } from '../styles/classNames';
import { Dialog } from './Dialog';
import { InlineMessage } from './InlineMessage';

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
  isSubmitting: boolean;
  submitError: string | null;
}

export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onClose,
  isSubmitting,
  submitError,
}: ConfirmDialogProps) {
  return (
    <Dialog title={title}>
      <div className="flex flex-col gap-4">
        <p className="text-sm text-text">{message}</p>
        {submitError && <InlineMessage message={submitError} tone="danger" />}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={SECONDARY_BUTTON_CLASS_NAME}>
            Volver
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className={PRIMARY_BUTTON_CLASS_NAME}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
