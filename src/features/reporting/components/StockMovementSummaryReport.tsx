import { useState } from 'react';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect, type SelectOption } from '../../../shared/components/OptionSelect';
import {
  FILTER_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { endOfLocalDayIso, startOfLocalDayIso } from '../../../shared/utils/format';
import {
  STOCK_MOVEMENT_TYPE_LABELS,
  StockMovementType,
} from '../../stock-movements/types/stockMovement';
import { useStockMovementSummary } from '../hooks/useReports';
import type { StockMovementSummaryFilters } from '../types/report';

interface StockMovementSummaryReportProps {
  warehouseOptions: SelectOption[];
  productOptions: SelectOption[];
}

export function StockMovementSummaryReport({
  warehouseOptions,
  productOptions,
}: StockMovementSummaryReportProps) {
  const [filters, setFilters] = useState<StockMovementSummaryFilters>({});
  const [occurredFromDate, setOccurredFromDate] = useState('');
  const [occurredToDate, setOccurredToDate] = useState('');
  const { data, isLoading, error } = useStockMovementSummary(filters);

  function handleDateRangeChange(fromDate: string, toDate: string) {
    setOccurredFromDate(fromDate);
    setOccurredToDate(toDate);
    setFilters({
      ...filters,
      occurredFrom: startOfLocalDayIso(fromDate),
      occurredTo: endOfLocalDayIso(toDate),
    });
  }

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
        <OptionSelect
          aria-label="Filtrar por producto"
          placeholder="Todos los productos"
          options={productOptions}
          value={filters.productId ?? ''}
          onChange={(event) => setFilters({ ...filters, productId: event.target.value || undefined })}
          className={FILTER_CLASS_NAME}
        />
        <label className="flex items-center gap-2 text-sm text-text-muted">
          Desde
          <input
            type="date"
            value={occurredFromDate}
            onChange={(event) => handleDateRangeChange(event.target.value, occurredToDate)}
            className={FILTER_CLASS_NAME}
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-text-muted">
          Hasta
          <input
            type="date"
            value={occurredToDate}
            onChange={(event) => handleDateRangeChange(occurredFromDate, event.target.value)}
            className={FILTER_CLASS_NAME}
          />
        </label>
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={false}
        loadingMessage="Calculando resumen..."
        emptyMessage=""
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Tipo de movimiento</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Movimientos</th>
                  <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Cantidad total</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(StockMovementType).map((movementType) => {
                  const totals = data.totalsByType[movementType];
                  return (
                    <tr key={movementType} className={TABLE_ROW_CLASS_NAME}>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        {STOCK_MOVEMENT_TYPE_LABELS[movementType]}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                        {totals.count}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                        {totals.totalQuantity}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </ListState>
    </div>
  );
}
