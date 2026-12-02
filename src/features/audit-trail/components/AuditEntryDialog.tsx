import { DetailField } from '../../../shared/components/DetailField';
import { Dialog } from '../../../shared/components/Dialog';
import { InlineMessage } from '../../../shared/components/InlineMessage';
import {
  SECONDARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { formatDateTime } from '../../../shared/utils/format';
import { AUDIT_ACTION_LABELS, AUDIT_ENTITY_TYPE_LABELS, type AuditEntry } from '../types/auditEntry';
import { diffSnapshots } from '../utils/diffSnapshots';

const EMPTY_VALUE = '—';

function formatSnapshotValue(value: unknown): string {
  if (value === undefined || value === null) {
    return EMPTY_VALUE;
  }
  return typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value);
}

interface AuditEntryDialogProps {
  entry: AuditEntry;
  onClose: () => void;
}

export function AuditEntryDialog({ entry, onClose }: AuditEntryDialogProps) {
  const changes = diffSnapshots(entry.oldValue, entry.newValue);

  return (
    <Dialog title="Detalle de auditoría" wide>
      <div className="flex flex-col gap-4">
        <dl className="grid gap-3 md:grid-cols-2">
          <DetailField label="Entidad">
            {AUDIT_ENTITY_TYPE_LABELS[entry.entityType]} ·{' '}
            <span className="font-mono text-xs">{entry.entityId}</span>
          </DetailField>
          <DetailField label="Acción">{AUDIT_ACTION_LABELS[entry.action]}</DetailField>
          <DetailField label="Usuario">{entry.actorUsername ?? entry.actorId ?? EMPTY_VALUE}</DetailField>
          <DetailField label="Fecha">{formatDateTime(entry.occurredAt)}</DetailField>
        </dl>

        {changes.length === 0 ? (
          <InlineMessage message="Sin cambios de campos registrados." />
        ) : (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Campo</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Antes</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Después</th>
                </tr>
              </thead>
              <tbody>
                {changes.map((change) => (
                  <tr key={change.field} className={`${TABLE_ROW_CLASS_NAME} align-top`}>
                    <td className={`${TABLE_CELL_CLASS_NAME} font-mono text-xs text-text`}>
                      {change.field}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      <pre className="whitespace-pre-wrap break-all text-xs">
                        {formatSnapshotValue(change.before)}
                      </pre>
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                      <pre className="whitespace-pre-wrap break-all text-xs">
                        {formatSnapshotValue(change.after)}
                      </pre>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-end">
          <button type="button" onClick={onClose} className={SECONDARY_BUTTON_CLASS_NAME}>
            Cerrar
          </button>
        </div>
      </div>
    </Dialog>
  );
}
