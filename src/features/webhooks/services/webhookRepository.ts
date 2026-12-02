import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  CreateWebhookSubscriptionInput,
  CreatedWebhookSubscription,
  UpdateWebhookSubscriptionInput,
  WebhookSubscription,
} from '../types/webhookSubscription';

const SUBSCRIPTIONS_PATH = '/api/v1/webhooks/subscriptions';

export interface WebhookRepository {
  list(page: number, pageSize: number): Promise<PageResponse<WebhookSubscription>>;
  create(input: CreateWebhookSubscriptionInput): Promise<CreatedWebhookSubscription>;
  update(subscriptionId: string, input: UpdateWebhookSubscriptionInput): Promise<WebhookSubscription>;
}

export const webhookApiRepository: WebhookRepository = {
  async list(page, pageSize) {
    const response = await apiClient.get<PageResponse<WebhookSubscription>>(SUBSCRIPTIONS_PATH, {
      params: { page, pageSize },
    });
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<CreatedWebhookSubscription>(SUBSCRIPTIONS_PATH, input);
    return response.data;
  },
  async update(subscriptionId, input) {
    const response = await apiClient.patch<WebhookSubscription>(
      `${SUBSCRIPTIONS_PATH}/${subscriptionId}`,
      input,
    );
    return response.data;
  },
};
