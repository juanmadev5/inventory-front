import { linesTotal } from '../../../shared/utils/orderMath';
import { SalesOrderStatus, type SalesOrderLine } from '../types/salesOrder';

/**
 * The DRAFT -> CONFIRMED -> SHIPPED state machine (plus CANCELLED from either of the
 * first two), per the API's 08-sales-orders-and-customers spec. Confirming reserves
 * stock; cancelling a CONFIRMED order releases whatever hasn't shipped.
 */
export function canEditSalesOrder(status: SalesOrderStatus): boolean {
  return status === SalesOrderStatus.Draft;
}

export function canConfirmSalesOrder(status: SalesOrderStatus): boolean {
  return status === SalesOrderStatus.Draft;
}

export function canCancelSalesOrder(status: SalesOrderStatus): boolean {
  return status === SalesOrderStatus.Draft || status === SalesOrderStatus.Confirmed;
}

export function canShipSalesOrder(status: SalesOrderStatus): boolean {
  return status === SalesOrderStatus.Confirmed;
}

export function salesOrderTotal(lines: SalesOrderLine[]): number {
  return linesTotal(
    lines.map((line) => ({ quantity: line.quantityOrdered, unitAmount: line.unitPrice })),
  );
}
