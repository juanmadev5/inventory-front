import { Role } from '../types/role';
import { ROUTES } from './routes';

export interface NavItem {
  label: string;
  path: string;
  /** The minimum role whose read access the API grants - lower roles don't see the item. */
  requiredRole: Role;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

/** The full domain, per inventory-api's docs/specs/00-domain-overview.md. */
export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Catálogo',
    items: [
      { label: 'Categorías', path: ROUTES.categories, requiredRole: Role.Staff },
      { label: 'Productos', path: ROUTES.products, requiredRole: Role.Staff },
      { label: 'Almacenes', path: ROUTES.warehouses, requiredRole: Role.Staff },
    ],
  },
  {
    label: 'Stock',
    items: [
      { label: 'Niveles de stock', path: ROUTES.stockLevels, requiredRole: Role.Staff },
      { label: 'Movimientos de stock', path: ROUTES.stockMovements, requiredRole: Role.Staff },
      { label: 'Alertas de stock bajo', path: ROUTES.stockAlerts, requiredRole: Role.Staff },
    ],
  },
  {
    label: 'Compras',
    items: [
      { label: 'Proveedores', path: ROUTES.suppliers, requiredRole: Role.Staff },
      { label: 'Órdenes de compra', path: ROUTES.purchaseOrders, requiredRole: Role.Staff },
    ],
  },
  {
    label: 'Ventas',
    items: [
      { label: 'Clientes', path: ROUTES.customers, requiredRole: Role.Staff },
      { label: 'Órdenes de venta', path: ROUTES.salesOrders, requiredRole: Role.Staff },
    ],
  },
  {
    label: 'Operaciones',
    items: [{ label: 'Conteos cíclicos', path: ROUTES.cycleCounts, requiredRole: Role.Staff }],
  },
  {
    label: 'Información',
    items: [
      { label: 'Reportes', path: ROUTES.reporting, requiredRole: Role.Manager },
      { label: 'Auditoría', path: ROUTES.auditTrail, requiredRole: Role.Admin },
    ],
  },
  {
    label: 'Administración',
    items: [
      { label: 'Usuarios', path: ROUTES.users, requiredRole: Role.Admin },
      { label: 'Webhooks', path: ROUTES.webhooks, requiredRole: Role.Admin },
    ],
  },
];

export function visibleNavGroups(hasRole: (role: Role) => boolean): NavGroup[] {
  return NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => hasRole(item.requiredRole)),
  })).filter((group) => group.items.length > 0);
}
