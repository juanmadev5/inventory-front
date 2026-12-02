import { useEffect, useState, useTransition } from 'react';
import { logger } from '../../../shared/utils/logger';
import { workQueueApiRepository, type WorkQueueRepository } from '../services/workQueueRepository';
import type { WorkQueueCounts } from '../types/workQueue';

const EMPTY_COUNTS: WorkQueueCounts = {
  activeStockAlerts: null,
  salesOrdersToShip: null,
  purchaseOrdersToReceive: null,
  openCycleCounts: null,
};

function settledValue(result: PromiseSettledResult<number>): number | null {
  return result.status === 'fulfilled' ? result.value : null;
}

/**
 * Loads every count independently: one failing endpoint blanks its own tile instead of
 * the whole home screen.
 */
export function useWorkQueue(repository: WorkQueueRepository = workQueueApiRepository) {
  const [counts, setCounts] = useState<WorkQueueCounts>(EMPTY_COUNTS);
  const [isLoading, startTransition] = useTransition();

  useEffect(() => {
    let isCurrentRequest = true;

    startTransition(async () => {
      const results = await Promise.allSettled([
        repository.countActiveStockAlerts(),
        repository.countSalesOrdersToShip(),
        repository.countPurchaseOrdersToReceive(),
        repository.countOpenCycleCounts(),
      ]);
      results
        .filter((result) => result.status === 'rejected')
        .forEach((result) => logger.warn('Work queue count failed to load', result.reason));
      if (isCurrentRequest) {
        const [activeStockAlerts, salesOrdersToShip, purchaseOrdersToReceive, openCycleCounts] =
          results.map(settledValue);
        setCounts({ activeStockAlerts, salesOrdersToShip, purchaseOrdersToReceive, openCycleCounts });
      }
    });

    return () => {
      isCurrentRequest = false;
    };
  }, [repository, startTransition]);

  return { counts, isLoading };
}
