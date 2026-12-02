import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  CreatePurchaseOrderInput,
  PurchaseOrder,
  PurchaseOrderListFilters,
  UpdatePurchaseOrderInput,
} from '../types/purchaseOrder';

const PURCHASE_ORDERS_PATH = '/api/v1/purchase-orders';

function purchaseOrderPath(purchaseOrderId: string): string {
  return `${PURCHASE_ORDERS_PATH}/${purchaseOrderId}`;
}

export interface PurchaseOrderRepository {
  list(
    page: number,
    pageSize: number,
    filters: PurchaseOrderListFilters,
  ): Promise<PageResponse<PurchaseOrder>>;
  getById(purchaseOrderId: string): Promise<PurchaseOrder>;
  create(input: CreatePurchaseOrderInput): Promise<PurchaseOrder>;
  update(purchaseOrderId: string, input: UpdatePurchaseOrderInput): Promise<PurchaseOrder>;
  place(purchaseOrderId: string): Promise<PurchaseOrder>;
  cancel(purchaseOrderId: string): Promise<PurchaseOrder>;
  receiveLine(purchaseOrderId: string, lineId: string, quantity: number): Promise<PurchaseOrder>;
}

export const purchaseOrderApiRepository: PurchaseOrderRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<PurchaseOrder>>(PURCHASE_ORDERS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async getById(purchaseOrderId) {
    const response = await apiClient.get<PurchaseOrder>(purchaseOrderPath(purchaseOrderId));
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<PurchaseOrder>(PURCHASE_ORDERS_PATH, input);
    return response.data;
  },
  async update(purchaseOrderId, input) {
    const response = await apiClient.patch<PurchaseOrder>(purchaseOrderPath(purchaseOrderId), input);
    return response.data;
  },
  async place(purchaseOrderId) {
    const response = await apiClient.post<PurchaseOrder>(
      `${purchaseOrderPath(purchaseOrderId)}/placement`,
    );
    return response.data;
  },
  async cancel(purchaseOrderId) {
    const response = await apiClient.post<PurchaseOrder>(
      `${purchaseOrderPath(purchaseOrderId)}/cancellation`,
    );
    return response.data;
  },
  async receiveLine(purchaseOrderId, lineId, quantity) {
    const response = await apiClient.post<PurchaseOrder>(
      `${purchaseOrderPath(purchaseOrderId)}/lines/${lineId}/receipts`,
      { quantity },
    );
    return response.data;
  },
};
