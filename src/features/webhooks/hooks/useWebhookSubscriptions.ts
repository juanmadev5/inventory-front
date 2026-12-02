import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { webhookApiRepository, type WebhookRepository } from '../services/webhookRepository';
import type { WebhookSubscription } from '../types/webhookSubscription';

type NoFilters = Record<string, never>;

const NO_FILTERS: NoFilters = {};

export function useWebhookSubscriptions(repository: WebhookRepository = webhookApiRepository) {
  return usePaginatedResource<WebhookSubscription, NoFilters>(repository.list, NO_FILTERS);
}
