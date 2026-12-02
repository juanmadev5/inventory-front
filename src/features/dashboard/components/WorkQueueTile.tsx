import { Link } from 'react-router-dom';

interface WorkQueueTileProps {
  count: number | null;
  isLoading: boolean;
  label: string;
  actionLabel: string;
  path: string;
  isUrgent: boolean;
}

const LOADING_PLACEHOLDER = '-';
const UNAVAILABLE_PLACEHOLDER = '?';

export function WorkQueueTile({ count, isLoading, label, actionLabel, path, isUrgent }: WorkQueueTileProps) {
  const hasPendingWork = count !== null && count > 0;
  const isHighlighted = isUrgent && hasPendingWork;

  let countText = String(count);
  if (count === null) {
    countText = isLoading ? LOADING_PLACEHOLDER : UNAVAILABLE_PLACEHOLDER;
  }

  let statusText = actionLabel;
  if (count === 0) {
    statusText = 'Nada pendiente';
  } else if (count === null && !isLoading) {
    statusText = 'No se pudo cargar';
  }

  return (
    <Link
      to={path}
      className={`group flex min-h-40 flex-col justify-between gap-4 rounded-lg border p-5 transition-colors ${
        isHighlighted
          ? 'border-primary bg-primary text-on-primary hover:bg-primary-hover'
          : 'border-border bg-surface text-text hover:border-text'
      }`}
    >
      <p className={`text-sm font-semibold ${isHighlighted ? 'text-on-primary' : 'text-text-muted'}`}>
        {label}
      </p>
      <div className="flex items-end justify-between gap-3">
        <span
          className={`text-5xl leading-none font-extrabold tracking-tight tabular-nums ${
            hasPendingWork || isHighlighted ? '' : 'text-text-muted'
          }`}
        >
          {countText}
        </span>
        <span
          className={`text-right text-sm font-semibold ${
            hasPendingWork ? 'underline decoration-2 underline-offset-4' : 'text-text-muted'
          } ${isHighlighted ? 'decoration-on-primary' : 'decoration-primary'}`}
        >
          {statusText}
        </span>
      </div>
    </Link>
  );
}
