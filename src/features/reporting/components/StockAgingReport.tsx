import { useState } from 'react';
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
import { endOfLocalDayIso, formatDateTime, formatOptional } from '../../../shared/utils/format';
import { useStockAging } from '../hooks/useReports';
import { ProductLabel } from '../../../shared/components/ProductLabel';

interface StockAgingReportProps {
  warehouseOptions: SelectOption[];
  productNameById: Map<string, string>;
  warehouseNameById: Map<string, string>;
}

export function StockAgingReport({
  warehouseOptions,
  productNameById,
  warehouseNameById,
}: StockAgingReportProps) {
  const { data, isLoading, error, page, setPage, filters, setFilters } = useStockAging();
  const [asOfDate, setAsOfDate] = useState('');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <OptionSelect
          aria-label="Filtrar por almacén"
          placeholder="Todos los almacenes"
          options={warehouseOptions}
          value={filters.warehouseId ?? ''}
          onChange={(event) =>
            setFilters({ ...filters, warehouseId: event.target.value || undefined })
          }
          className={FILTER_CLASS_NAME}
        />
        <label className="flex items-center gap-2 text-sm text-text-muted">
          Al día
          <input
            type="date"
            value={asOfDate}
            onChange={(event) => {
              setAsOfDate(event.target.value);
              setFilters({ ...filters, asOf: endOfLocalDayIso(event.target.value) });
            }}
            className={FILTER_CLASS_NAME}
          />
        </label>
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Calculando antigüedad..."
        emptyMessage="No hay stock para analizar."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Almacén</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>En mano</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Último movimiento</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Días sin movimiento</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((row) => (
                  <tr key={`${row.productId}-${row.warehouseId}`} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      <ProductLabel label={productNameById.get(row.productId) ?? row.productId} />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      {warehouseNameById.get(row.warehouseId) ?? row.warehouseId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {row.quantityOnHand}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {formatDateTime(row.lastMovementAt)}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                      {formatOptional(row.daysSinceLastMovement)}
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
