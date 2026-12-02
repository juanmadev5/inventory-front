import { useState } from 'react';
import { Dialog } from '../../../shared/components/Dialog';
import { FormField } from '../../../shared/components/FormField';
import { InlineMessage } from '../../../shared/components/InlineMessage';
import {
  INPUT_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  SECONDARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import type { ProductImportResult } from '../types/product';

const CSV_HEADER = 'sku,name,description,categoryName,unitOfMeasure';
const MAX_DATA_ROWS = 1000;

interface ProductImportDialogProps {
  result: ProductImportResult | null;
  onImport: (file: File) => Promise<void>;
  onClose: () => void;
  isImporting: boolean;
  submitError: string | null;
}

export function ProductImportDialog({
  result,
  onImport,
  onClose,
  isImporting,
  submitError,
}: ProductImportDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  return (
    <Dialog title="Importar productos (CSV)" wide>
      <div className="flex flex-col gap-4">
        {result ? (
          <>
            <p className="text-sm text-text">
              Se importaron <span className="font-semibold">{result.importedCount}</span> de{' '}
              {result.totalRows} filas.
            </p>
            {result.errors.length > 0 && (
              <div className={TABLE_WRAPPER_CLASS_NAME}>
                <table className={TABLE_CLASS_NAME}>
                  <thead className={TABLE_HEAD_CLASS_NAME}>
                    <tr>
                      <th className={TABLE_CELL_CLASS_NAME}>Fila</th>
                      <th className={TABLE_CELL_CLASS_NAME}>SKU</th>
                      <th className={TABLE_CELL_CLASS_NAME}>Error</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.errors.map((rowError) => (
                      <tr key={rowError.row} className={TABLE_ROW_CLASS_NAME}>
                        <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>{rowError.row}</td>
                        <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>{rowError.sku}</td>
                        <td className={`${TABLE_CELL_CLASS_NAME} text-danger`}>{rowError.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="flex justify-end">
              <button type="button" onClick={onClose} className={PRIMARY_BUTTON_CLASS_NAME}>
                Listo
              </button>
            </div>
          </>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (selectedFile) {
                void onImport(selectedFile);
              }
            }}
            className="flex flex-col gap-4"
          >
            <p className="text-sm text-text-muted">
              Encabezado requerido: <code className="font-mono">{CSV_HEADER}</code>. Máximo{' '}
              {MAX_DATA_ROWS} filas. Las filas válidas se importan aunque otras fallen.
            </p>
            <FormField label="Archivo CSV" htmlFor="product-import-file">
              <input
                id="product-import-file"
                type="file"
                accept=".csv,text/csv"
                onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
                className={INPUT_CLASS_NAME}
              />
            </FormField>
            {submitError && <InlineMessage message={submitError} tone="danger" />}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={onClose} className={SECONDARY_BUTTON_CLASS_NAME}>
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!selectedFile || isImporting}
                className={PRIMARY_BUTTON_CLASS_NAME}
              >
                Importar
              </button>
            </div>
          </form>
        )}
      </div>
    </Dialog>
  );
}
