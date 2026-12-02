import { useState } from 'react';
import { INPUT_CLASS_NAME, SECONDARY_BUTTON_CLASS_NAME } from '../../../shared/styles/classNames';

interface CountLineInputProps {
  productLabel: string;
  countedQuantity: number | null;
  isSaving: boolean;
  onSave: (countedQuantity: number) => void;
}

/** Records (or overwrites) one line's counted quantity in place. */
export function CountLineInput({
  productLabel,
  countedQuantity,
  isSaving,
  onSave,
}: CountLineInputProps) {
  const [draftQuantity, setDraftQuantity] = useState(countedQuantity?.toString() ?? '');
  const parsedQuantity = Number(draftQuantity);
  const isValid = draftQuantity !== '' && Number.isInteger(parsedQuantity) && parsedQuantity >= 0;
  const isUnchanged = isValid && parsedQuantity === countedQuantity;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (isValid) {
          onSave(parsedQuantity);
        }
      }}
      className="flex items-center justify-end gap-2"
    >
      <input
        type="number"
        min={0}
        aria-label={`Cantidad contada de ${productLabel}`}
        value={draftQuantity}
        onChange={(event) => setDraftQuantity(event.target.value)}
        className={`${INPUT_CLASS_NAME} max-w-28`}
      />
      <button
        type="submit"
        disabled={!isValid || isUnchanged || isSaving}
        className={SECONDARY_BUTTON_CLASS_NAME}
      >
        Guardar
      </button>
    </form>
  );
}
