import { InlineMessage } from '../../../shared/components/InlineMessage';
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
import { formatMoney } from '../../../shared/utils/format';
import { useInventoryValuation } from '../hooks/useReports';
import { ProductLabel } from '../../../shared/components/ProductLabel';

interface InventoryValuationReportProps {
  warehouseOptions: SelectOption[];
  productNameById: Map<string, string>;
  warehouseNameById: Map<string, string>;
  categoryNameById: Map<string, string>;
}

export function InventoryValuationReport({
  warehouseOptions,
  productNameById,
  warehouseNameById,
  categoryNameById,
}: InventoryValuationReportProps) {
  const { data, isLoading, error, page, setPage, filters, setFilters } = useInventoryValuation();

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
        loadingMessage="Calculando valoración..."
        emptyMessage="No hay stock para valorizar."
      >
        {data && (
          <>
            <div className={TABLE_WRAPPER_CLASS_NAME}>
              <table className={TABLE_CLASS_NAME}>
                <thead className={TABLE_HEAD_CLASS_NAME}>
                  <tr>
                    <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
                    <th className={TABLE_CELL_CLASS_NAME}>Categoría</th>
                    <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                    <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>En mano</th>
                    <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Costo promedio</th>
                    <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((row) => (
                    <tr key={`${row.productId}-${row.warehouseId}`} className={TABLE_ROW_CLASS_NAME}>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        <ProductLabel label={productNameById.get(row.productId) ?? row.productId} />
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                        {categoryNameById.get(row.categoryId) ?? row.categoryId}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        {warehouseNameById.get(row.warehouseId) ?? row.warehouseId}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                        {row.quantityOnHand}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text-muted`}>
                        {formatMoney(row.unitCost)}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                        {formatMoney(row.value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-border">
                  <tr>
                    <td colSpan={5} className={`${TABLE_CELL_CLASS_NAME} text-right font-medium text-text`}>
                      Total de esta página
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right font-semibold text-text`}>
                      {formatMoney(data.pageTotalValue)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            {data.excludedCount > 0 && (
              <InlineMessage
                message={`${data.excludedCount} fila(s) de esta página sin costo conocido (el producto nunca apareció en una orden de compra) no suman al total.`}
              />
            )}
          </>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}
    </div>
  );
}
