/**
 * Utility-class combinations repeated across every form and list screen - kept as
 * constants so a restyle is one edit, per docs/conventions/styling.md.
 */
const FIELD_CLASS_NAME =
  'rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-text outline-none transition-colors placeholder:text-text-muted hover:border-secondary focus:border-focus focus:ring-2 focus:ring-primary/70';

export const INPUT_CLASS_NAME = `w-full ${FIELD_CLASS_NAME}`;

export const FILTER_CLASS_NAME = `w-full max-w-xs ${FIELD_CLASS_NAME}`;

export const PRIMARY_BUTTON_CLASS_NAME =
  'rounded-md bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:opacity-60';

export const SECONDARY_BUTTON_CLASS_NAME =
  'rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-text disabled:opacity-60';

export const DANGER_BUTTON_CLASS_NAME =
  'rounded-md border border-danger bg-surface px-4 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger hover:text-surface disabled:opacity-60';

export const LINK_BUTTON_CLASS_NAME =
  'text-sm font-semibold text-text underline decoration-primary decoration-2 underline-offset-4 hover:decoration-text disabled:opacity-60';

export const TABLE_WRAPPER_CLASS_NAME =
  'overflow-x-auto rounded-lg border border-border bg-surface';
export const TABLE_CLASS_NAME = 'w-full text-left text-sm';
export const TABLE_HEAD_CLASS_NAME =
  'border-b border-border bg-surface-muted text-xs font-semibold text-text-muted';
export const TABLE_ROW_CLASS_NAME =
  'border-b border-border transition-colors last:border-0 hover:bg-surface-muted';
export const TABLE_CELL_CLASS_NAME = 'px-4 py-2.5';
