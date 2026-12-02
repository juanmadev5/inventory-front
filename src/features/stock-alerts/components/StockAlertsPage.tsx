import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Tabs, type TabDefinition } from '../../../shared/components/Tabs';
import { toNameMap } from '../../../shared/utils/format';
import { toSelectOptions } from '../../../shared/utils/options';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { ReorderThresholdTable } from './ReorderThresholdTable';
import { StockAlertTable } from './StockAlertTable';

type StockAlertsTabId = 'alerts' | 'thresholds';

const TABS: TabDefinition<StockAlertsTabId>[] = [
  { id: 'alerts', label: 'Alertas activas' },
  { id: 'thresholds', label: 'Umbrales de reorden' },
];

export function StockAlertsPage() {
  const [activeTabId, setActiveTabId] = useState<StockAlertsTabId>('alerts');
  const products = useProductOptions();
  const warehouses = useWarehouseOptions();

  const productNameById = toNameMap(products, formatProductLabel);
  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);
  const warehouseOptions = toSelectOptions(warehouses, (warehouse) => warehouse.name);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="Alertas de stock bajo" />
      <Tabs tabs={TABS} activeTabId={activeTabId} onChange={setActiveTabId} />

      {activeTabId === 'alerts' ? (
        <StockAlertTable
          warehouseOptions={warehouseOptions}
          productNameById={productNameById}
          warehouseNameById={warehouseNameById}
        />
      ) : (
        <ReorderThresholdTable
          productOptions={toSelectOptions(products, formatProductLabel)}
          warehouseOptions={warehouseOptions}
          productNameById={productNameById}
          warehouseNameById={warehouseNameById}
        />
      )}
    </div>
  );
}
