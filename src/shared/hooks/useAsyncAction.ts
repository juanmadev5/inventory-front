import { useState } from 'react';
import type { AppError } from '../services/errors/AppError';

export type ActionResult<TValue> = { succeeded: true; value: TValue } | { succeeded: false };

interface UseAsyncActionResult {
  run: <TValue>(action: () => Promise<TValue>) => Promise<ActionResult<TValue>>;
  isRunning: boolean;
  error: AppError | null;
  clearError: () => void;
}

/**
 * The saving/error bookkeeping every mutation hook needs. A failure is recorded in
 * `error` and reported as `succeeded: false` rather than rethrown, so it never escapes
 * a form's submit handler as an unhandled rejection.
 */
export function useAsyncAction(): UseAsyncActionResult {
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<AppError | null>(null);

  async function run<TValue>(action: () => Promise<TValue>): Promise<ActionResult<TValue>> {
    setIsRunning(true);
    setError(null);
    try {
      return { succeeded: true, value: await action() };
    } catch (caughtError) {
      setError(caughtError as AppError);
      return { succeeded: false };
    } finally {
      setIsRunning(false);
    }
  }

  return { run, isRunning, error, clearError: () => setError(null) };
}
