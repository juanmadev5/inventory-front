interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const canGoPrevious = page > 1;
  const canGoNext = page < totalPages;

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <button
        type="button"
        disabled={!canGoPrevious}
        onClick={() => onPageChange(page - 1)}
        className="rounded-md border border-border-strong bg-surface px-3 py-1.5 text-sm font-medium text-text transition-colors hover:border-text disabled:opacity-40 disabled:hover:border-border-strong"
      >
        Anterior
      </button>
      <span className="text-sm text-text-muted tabular-nums">
        Página {page} de {totalPages}
      </span>
      <button
        type="button"
        disabled={!canGoNext}
        onClick={() => onPageChange(page + 1)}
        className="rounded-md border border-border-strong bg-surface px-3 py-1.5 text-sm font-medium text-text transition-colors hover:border-text disabled:opacity-40 disabled:hover:border-border-strong"
      >
        Siguiente
      </button>
    </div>
  );
}
