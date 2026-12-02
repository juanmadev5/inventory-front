import {
  LINK_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../styles/classNames';
import type { Contact } from '../types/contact';
import { Role } from '../types/role';
import { formatOptional } from '../utils/format';
import { RequireRole } from './RequireRole';

interface ContactTableProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
}

/** Suppliers and customers list - editing is MANAGER+ for both. */
export function ContactTable({ contacts, onEdit }: ContactTableProps) {
  return (
    <div className={TABLE_WRAPPER_CLASS_NAME}>
      <table className={TABLE_CLASS_NAME}>
        <thead className={TABLE_HEAD_CLASS_NAME}>
          <tr>
            <th className={TABLE_CELL_CLASS_NAME}>Nombre</th>
            <th className={TABLE_CELL_CLASS_NAME}>Correo</th>
            <th className={TABLE_CELL_CLASS_NAME}>Teléfono</th>
            <th className={TABLE_CELL_CLASS_NAME} />
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id} className={TABLE_ROW_CLASS_NAME}>
              <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>{contact.name}</td>
              <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                {formatOptional(contact.email)}
              </td>
              <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                {formatOptional(contact.phone)}
              </td>
              <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                <RequireRole role={Role.Manager}>
                  <button
                    type="button"
                    onClick={() => onEdit(contact)}
                    className={LINK_BUTTON_CLASS_NAME}
                  >
                    Editar
                  </button>
                </RequireRole>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
