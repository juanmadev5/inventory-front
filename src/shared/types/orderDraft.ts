/**
 * What the shared order form collects - purchase and sales orders are symmetric twins
 * (the API's 08 spec mirrors 03), so each feature maps this onto its own request:
 * counterparty = supplier/customer, date = expected delivery/ship, unitAmount = cost/price.
 */
export interface OrderDraftLine {
  productId: string;
  quantityOrdered: number;
  unitAmount: number;
}

export interface OrderDraft {
  counterpartyId: string;
  warehouseId: string;
  date?: string;
  lines: OrderDraftLine[];
}
