import type { ReactNode } from 'react';
import {
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../styles/classNames';
import { formatMoney } from '../utils/format';
import { lineSubtotal, remainingQuantity } from '../utils/orderMath';
import { ProductLabel } from './ProductLabel';

/** A purchase or sales order line, normalized: fulfilled = received/shipped, unitAmount = cost/price. */
export interface OrderLineView {
  id: string;
  productId: string;
  quantityOrdered: number;
  quantityFulfilled: number;
  unitAmount: number;
}

interface OrderLinesTableProps {
  lines: OrderLineView[];
  productNameById: Map<string, string>;
  fulfilledLabel: string;
  unitAmountLabel: string;
  renderAction?: (line: OrderLineView, remaining: number) => ReactNode;
}

export function OrderLinesTable({
  lines,
  productNameById,
  fulfilledLabel,
  unitAmountLabel,
  renderAction,
}: OrderLinesTableProps) {
  return (
    <div className={TABLE_WRAPPER_CLASS_NAME}>
      <table className={TABLE_CLASS_NAME}>
        <thead className={TABLE_HEAD_CLASS_NAME}>
          <tr>
            <th className={TABLE_CELL_CLASS_NAME}>Producto</th>
            <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Ordenado</th>
            <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>{fulfilledLabel}</th>
            <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Pendiente</th>
            <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>{unitAmountLabel}</th>
            <th className={`${TABLE_CELL_CLASS_NAME} text-right`}>Subtotal</th>
            {renderAction && <th className={TABLE_CELL_CLASS_NAME} />}
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => {
            const remaining = remainingQuantity(line.quantityOrdered, line.quantityFulfilled);
            return (
              <tr key={line.id} className={TABLE_ROW_CLASS_NAME}>
                <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                  <ProductLabel label={productNameById.get(line.productId) ?? line.productId} />
                </td>
                <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                  {line.quantityOrdered}
                </td>
                <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text-muted`}>
                  {line.quantityFulfilled}
                </td>
                <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>{remaining}</td>
                <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text-muted`}>
                  {formatMoney(line.unitAmount)}
                </td>
                <td className={`${TABLE_CELL_CLASS_NAME} text-right text-text`}>
                  {formatMoney(lineSubtotal(line.quantityOrdered, line.unitAmount))}
                </td>
                {renderAction && (
                  <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                    {renderAction(line, remaining)}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
