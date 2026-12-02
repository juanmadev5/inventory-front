import { ListState } from '../../../shared/components/ListState';
import { OptionSelect, type SelectOption } from '../../../shared/components/OptionSelect';
import { Pagination } from '../../../shared/components/Pagination';
import {
  FILTER_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { useStockAlerts } from '../hooks/useStockAlerts';
import { ProductLabel } from '../../../shared/components/ProductLabel';

interface StockAlertTableProps {
  warehouseOptions: SelectOption[];
  productNameById: Map<string, string>;
  warehouseNameById: Map<string, string>;
}

export function StockAlertTable({
  warehouseOptions,
  productNameById,
  warehouseNameById,
}: StockAlertTableProps) {
  const { data, isLoading, error, page, setPage, filters, setFilters } = useStockAlerts();

  return (
    <div className="flex flex-col gap-4">
      <OptionSelect
        aria-label="Filtrar por almacén"
        placeholder="Todos los almacenes"
        options={warehouseOptions}
        value={filters.warehouseId ?? ''}
        onChange={(event) => setFilters({ warehouseId: event.target.value || undefined })}
        className={FILTER_CLASS_NAME}
      />

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando alertas..."
        emptyMessage="No hay productos por debajo de su punto de reorden."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>En mano</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Punto de reorden</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Reorden sugerido</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((alert) => (
                  <tr key={alert.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      <ProductLabel label={productNameById.get(alert.productId) ?? alert.productId} />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {warehouseNameById.get(alert.warehouseId) ?? alert.warehouseId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right font-medium text-danger`}>
                      {alert.quantityOnHand}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text-muted`}>
                      {alert.reorderPoint}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {alert.reorderQuantity}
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
