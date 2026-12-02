import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { downloadBlob } from '../../../shared/utils/download';
import { productApiRepository, type ProductRepository } from '../services/productRepository';
import type { ProductListFilters } from '../types/product';

const EXPORT_FILE_NAME = 'productos.csv';

export function useProductCsv(repository: ProductRepository = productApiRepository) {
  const importAction = useAsyncAction();
  const exportAction = useAsyncAction();

  return {
    importProducts: (file: File) => importAction.run(() => repository.importCsv(file)),
    isImporting: importAction.isRunning,
    importError: importAction.error,
    clearImportError: importAction.clearError,
    exportProducts: (filters: ProductListFilters) =>
      exportAction.run(async () => downloadBlob(await repository.exportCsv(filters), EXPORT_FILE_NAME)),
    isExporting: exportAction.isRunning,
    exportError: exportAction.error,
  };
}
