import type { AuditSnapshot } from '../types/auditEntry';

export interface SnapshotFieldChange {
  field: string;
  before: unknown;
  after: unknown;
}

/**
 * Every top-level field whose value differs between the two snapshots, compared by
 * JSON value (so nested objects/arrays compare by content, not reference). A CREATED
 * entry has no `before`, so every field of `after` is reported as a change.
 */
export function diffSnapshots(
  before: AuditSnapshot | null,
  after: AuditSnapshot,
): SnapshotFieldChange[] {
  const previous = before ?? {};
  const fieldNames = [...new Set([...Object.keys(previous), ...Object.keys(after)])].sort();

  return fieldNames
    .filter((field) => JSON.stringify(previous[field]) !== JSON.stringify(after[field]))
    .map((field) => ({ field, before: previous[field], after: after[field] }));
}
