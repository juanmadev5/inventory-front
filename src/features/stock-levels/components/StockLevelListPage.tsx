import { ListState } from '../../../shared/components/ListState';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import {
  FILTER_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { toNameMap } from '../../../shared/utils/format';
import { toSelectOptions } from '../../../shared/utils/options';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { useStockLevels } from '../hooks/useStockLevels';
import { calculateQuantityAvailable } from '../utils/calculateQuantityAvailable';
import { ProductLabel } from '../../../shared/components/ProductLabel';

export function StockLevelListPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters } = useStockLevels();
  const productOptions = useProductOptions();
  const warehouseOptions = useWarehouseOptions();

  const productNameById = toNameMap(productOptions, formatProductLabel);
  const warehouseNameById = toNameMap(warehouseOptions, (warehouse) => warehouse.name);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="Niveles de stock" />

      <div className="flex flex-wrap gap-2">
        <OptionSelect
          aria-label="Filtrar por producto"
          placeholder="Todos los productos"
          options={toSelectOptions(productOptions, formatProductLabel)}
          value={filters.productId ?? ''}
          onChange={(event) =>
            setFilters({ ...filters, productId: event.target.value || undefined })
          }
          className={FILTER_CLASS_NAME}
        />
        <OptionSelect
          aria-label="Filtrar por almacén"
          placeholder="Todos los almacenes"
          options={toSelectOptions(warehouseOptions, (warehouse) => warehouse.name)}
          value={filters.warehouseId ?? ''}
          onChange={(event) =>
            setFilters({ ...filters, warehouseId: event.target.value || undefined })
          }
          className={FILTER_CLASS_NAME}
        />
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando niveles de stock..."
        emptyMessage="No hay niveles de stock todavía."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>En mano</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Reservado</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Disponible</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((stockLevel) => (
                  <tr key={stockLevel.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      <ProductLabel label={productNameById.get(stockLevel.productId) ?? stockLevel.productId} />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {warehouseNameById.get(stockLevel.warehouseId) ?? stockLevel.warehouseId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text-muted`}>
                      {stockLevel.quantityOnHand}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text-muted`}>
                      {stockLevel.quantityReserved}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right font-medium text-text`}>
                      {calculateQuantityAvailable(
                        stockLevel.quantityOnHand,
                        stockLevel.quantityReserved,
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}
    </div>
  );
}
