/**
 * Utility-class combinations repeated across every form and list screen - kept as
 * constants so a restyle is one edit, per docs/conventions/styling.md.
 */
export const INPUT_CLASS_NAME =
  'w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-text outline-none focus:border-primary';

export const FILTER_CLASS_NAME =
  'w-full max-w-xs rounded-md border border-border bg-surface px-3 py-2 text-sm text-text outline-none focus:border-primary';

export const PRIMARY_BUTTON_CLASS_NAME =
  'rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary/90 disabled:opacity-60';

export const SECONDARY_BUTTON_CLASS_NAME =
  'rounded-md border border-border px-4 py-2 text-sm text-text hover:bg-background disabled:opacity-60';

export const DANGER_BUTTON_CLASS_NAME =
  'rounded-md border border-danger px-4 py-2 text-sm text-danger hover:bg-danger/10 disabled:opacity-60';

export const LINK_BUTTON_CLASS_NAME = 'text-sm text-primary hover:underline disabled:opacity-60';

export const TABLE_WRAPPER_CLASS_NAME = 'overflow-x-auto rounded-md border border-border bg-surface';
export const TABLE_CLASS_NAME = 'w-full text-left text-sm';
export const TABLE_HEAD_CLASS_NAME = 'border-b border-border text-text-muted';
export const TABLE_ROW_CLASS_NAME = 'border-b border-border last:border-0';
export const TABLE_CELL_CLASS_NAME = 'px-4 py-2';
