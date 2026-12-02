import { PageHeader } from '../../../shared/components/PageHeader';
import { ROUTES } from '../../../shared/config/routes';
import { useWorkQueue } from '../hooks/useWorkQueue';
import type { WorkQueueKey } from '../types/workQueue';
import { WorkQueueTile } from './WorkQueueTile';

interface WorkQueueTileDefinition {
  key: WorkQueueKey;
  label: string;
  actionLabel: string;
  path: string;
  /** Pending items here mean stock is running out - the one tile allowed to shout. */
  isUrgent: boolean;
}

const WORK_QUEUE_TILES: WorkQueueTileDefinition[] = [
  {
    key: 'activeStockAlerts',
    label: 'Productos bajo el punto de reorden',
    actionLabel: 'Ver alertas',
    path: ROUTES.stockAlerts,
    isUrgent: true,
  },
  {
    key: 'salesOrdersToShip',
    label: 'Órdenes de venta por despachar',
    actionLabel: 'Ver órdenes de venta',
    path: ROUTES.salesOrders,
    isUrgent: false,
  },
  {
    key: 'purchaseOrdersToReceive',
    label: 'Órdenes de compra por recibir',
    actionLabel: 'Ver órdenes de compra',
    path: ROUTES.purchaseOrders,
    isUrgent: false,
  },
  {
    key: 'openCycleCounts',
    label: 'Conteos cíclicos abiertos',
    actionLabel: 'Ver conteos',
    path: ROUTES.cycleCounts,
    isUrgent: false,
  },
];

export function DashboardPage() {
  const { counts, isLoading } = useWorkQueue();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Pendientes" />
      <section aria-label="Trabajo pendiente" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {WORK_QUEUE_TILES.map((tile) => (
          <WorkQueueTile
            key={tile.key}
            count={counts[tile.key]}
            isLoading={isLoading}
            label={tile.label}
            actionLabel={tile.actionLabel}
            path={tile.path}
            isUrgent={tile.isUrgent}
          />
        ))}
      </section>
    </div>
  );
}
