import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  CreateSalesOrderInput,
  SalesOrder,
  SalesOrderListFilters,
  UpdateSalesOrderInput,
} from '../types/salesOrder';

const SALES_ORDERS_PATH = '/api/v1/sales-orders';

function salesOrderPath(salesOrderId: string): string {
  return `${SALES_ORDERS_PATH}/${salesOrderId}`;
}

export interface SalesOrderRepository {
  list(
    page: number,
    pageSize: number,
    filters: SalesOrderListFilters,
  ): Promise<PageResponse<SalesOrder>>;
  getById(salesOrderId: string): Promise<SalesOrder>;
  create(input: CreateSalesOrderInput): Promise<SalesOrder>;
  update(salesOrderId: string, input: UpdateSalesOrderInput): Promise<SalesOrder>;
  confirm(salesOrderId: string): Promise<SalesOrder>;
  cancel(salesOrderId: string): Promise<SalesOrder>;
  shipLine(salesOrderId: string, lineId: string, quantity: number): Promise<SalesOrder>;
}

export const salesOrderApiRepository: SalesOrderRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<SalesOrder>>(SALES_ORDERS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async getById(salesOrderId) {
    const response = await apiClient.get<SalesOrder>(salesOrderPath(salesOrderId));
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<SalesOrder>(SALES_ORDERS_PATH, input);
    return response.data;
  },
  async update(salesOrderId, input) {
    const response = await apiClient.patch<SalesOrder>(salesOrderPath(salesOrderId), input);
    return response.data;
  },
  async confirm(salesOrderId) {
    const response = await apiClient.post<SalesOrder>(
      `${salesOrderPath(salesOrderId)}/confirmation`,
    );
    return response.data;
  },
  async cancel(salesOrderId) {
    const response = await apiClient.post<SalesOrder>(
      `${salesOrderPath(salesOrderId)}/cancellation`,
    );
    return response.data;
  },
  async shipLine(salesOrderId, lineId, quantity) {
    const response = await apiClient.post<SalesOrder>(
      `${salesOrderPath(salesOrderId)}/lines/${lineId}/shipments`,
      { quantity },
    );
    return response.data;
  },
};
