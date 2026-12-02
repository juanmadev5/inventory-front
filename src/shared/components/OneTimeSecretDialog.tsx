import { useState } from 'react';
import { PRIMARY_BUTTON_CLASS_NAME, SECONDARY_BUTTON_CLASS_NAME } from '../styles/classNames';
import { logger } from '../utils/logger';
import { Dialog } from './Dialog';
import { InlineMessage } from './InlineMessage';

const COPIED_FEEDBACK_MS = 2000;

interface OneTimeSecretDialogProps {
  title: string;
  description: string;
  secret: string;
  onClose: () => void;
}

/**
 * Shows a value the API returns exactly once (a temporary password, a webhook signing
 * secret) - it cannot be fetched again after this dialog closes.
 */
export function OneTimeSecretDialog({ title, description, secret, onClose }: OneTimeSecretDialogProps) {
  const [wasCopied, setWasCopied] = useState(false);

  async function copySecret() {
    try {
      await navigator.clipboard.writeText(secret);
      setWasCopied(true);
      setTimeout(() => setWasCopied(false), COPIED_FEEDBACK_MS);
    } catch (error) {
      logger.warn('Clipboard write failed', error);
    }
  }

  return (
    <Dialog title={title}>
      <div className="flex flex-col gap-4">
        <p className="text-sm text-text">{description}</p>
        <code className="break-all rounded-md border border-border bg-background px-3 py-2 font-mono text-sm text-text">
          {secret}
        </code>
        <InlineMessage
          message="Guárdalo ahora: no se podrá volver a ver después de cerrar este diálogo."
          tone="danger"
        />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={copySecret} className={SECONDARY_BUTTON_CLASS_NAME}>
            {wasCopied ? 'Copiado' : 'Copiar'}
          </button>
          <button type="button" onClick={onClose} className={PRIMARY_BUTTON_CLASS_NAME}>
            Listo
          </button>
        </div>
      </div>
    </Dialog>
  );
}
