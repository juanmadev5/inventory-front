import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { webhookApiRepository, type WebhookRepository } from '../services/webhookRepository';
import type {
  CreateWebhookSubscriptionInput,
  UpdateWebhookSubscriptionInput,
} from '../types/webhookSubscription';

export function useWebhookMutations(repository: WebhookRepository = webhookApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createSubscription: (input: CreateWebhookSubscriptionInput) =>
      run(() => repository.create(input)),
    updateSubscription: (subscriptionId: string, input: UpdateWebhookSubscriptionInput) =>
      run(() => repository.update(subscriptionId, input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
