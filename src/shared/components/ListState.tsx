import type { ReactNode } from 'react';
import type { AppError } from '../services/errors/AppError';
import { InlineMessage } from './InlineMessage';

interface ListStateProps {
  isLoading: boolean;
  error: AppError | null;
  isEmpty: boolean;
  loadingMessage: string;
  emptyMessage: string;
  children: ReactNode;
}

/** The loading / error / empty / content switch every list screen renders. */
export function ListState({
  isLoading,
  error,
  isEmpty,
  loadingMessage,
  emptyMessage,
  children,
}: ListStateProps) {
  if (isLoading) {
    return (
      <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted px-4 py-12 text-center">
        <InlineMessage message={loadingMessage} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted px-4 py-12 text-center">
        <InlineMessage message={error.message} tone="danger" />
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted px-4 py-12 text-center">
        <InlineMessage message={emptyMessage} />
      </div>
    );
  }

  return <>{children}</>;
}
