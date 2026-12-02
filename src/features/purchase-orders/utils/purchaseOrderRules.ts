import { linesTotal } from '../../../shared/utils/orderMath';
import { PurchaseOrderStatus, type PurchaseOrderLine } from '../types/purchaseOrder';

/**
 * The DRAFT -> ORDERED -> RECEIVED state machine (plus CANCELLED from either of the
 * first two), per the API's 03-suppliers-and-purchase-orders spec. The API enforces it;
 * this only decides which actions to offer.
 */
export function canEditPurchaseOrder(status: PurchaseOrderStatus): boolean {
  return status === PurchaseOrderStatus.Draft;
}

export function canPlacePurchaseOrder(status: PurchaseOrderStatus): boolean {
  return status === PurchaseOrderStatus.Draft;
}

export function canCancelPurchaseOrder(status: PurchaseOrderStatus): boolean {
  return status === PurchaseOrderStatus.Draft || status === PurchaseOrderStatus.Ordered;
}

export function canReceivePurchaseOrder(status: PurchaseOrderStatus): boolean {
  return status === PurchaseOrderStatus.Ordered;
}

export function purchaseOrderTotal(lines: PurchaseOrderLine[]): number {
  return linesTotal(
    lines.map((line) => ({ quantity: line.quantityOrdered, unitAmount: line.unitCost })),
  );
}
