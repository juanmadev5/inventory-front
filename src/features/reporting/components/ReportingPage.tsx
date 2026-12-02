import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Tabs, type TabDefinition } from '../../../shared/components/Tabs';
import { toNameMap } from '../../../shared/utils/format';
import { toSelectOptions } from '../../../shared/utils/options';
import { useCategoryOptions } from '../../categories/hooks/useCategoryOptions';
import { useProductOptions } from '../../products/hooks/useProductOptions';
import { formatProductLabel } from '../../products/utils/productLabel';
import { useWarehouseOptions } from '../../warehouses/hooks/useWarehouseOptions';
import { InventoryValuationReport } from './InventoryValuationReport';
import { StockAgingReport } from './StockAgingReport';
import { StockMovementSummaryReport } from './StockMovementSummaryReport';

type ReportTabId = 'valuation' | 'movements' | 'aging';

const TABS: TabDefinition<ReportTabId>[] = [
  { id: 'valuation', label: 'Valoración de inventario' },
  { id: 'movements', label: 'Resumen de movimientos' },
  { id: 'aging', label: 'Antigüedad de stock' },
];

/** All three reports are MANAGER+ (the API's 10-reporting spec). */
export function ReportingPage() {
  const [activeTabId, setActiveTabId] = useState<ReportTabId>('valuation');
  const products = useProductOptions();
  const warehouses = useWarehouseOptions();
  const categories = useCategoryOptions();

  const productNameById = toNameMap(products, formatProductLabel);
  const warehouseNameById = toNameMap(warehouses, (warehouse) => warehouse.name);
  const warehouseOptions = toSelectOptions(warehouses, (warehouse) => warehouse.name);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="Reportes" />
      <Tabs tabs={TABS} activeTabId={activeTabId} onChange={setActiveTabId} />

      {activeTabId === 'valuation' && (
        <InventoryValuationReport
          warehouseOptions={warehouseOptions}
          productNameById={productNameById}
          warehouseNameById={warehouseNameById}
          categoryNameById={toNameMap(categories, (category) => category.name)}
        />
      )}
      {activeTabId === 'movements' && (
        <StockMovementSummaryReport
          warehouseOptions={warehouseOptions}
          productOptions={toSelectOptions(products, formatProductLabel)}
        />
      )}
      {activeTabId === 'aging' && (
        <StockAgingReport
          warehouseOptions={warehouseOptions}
          productNameById={productNameById}
          warehouseNameById={warehouseNameById}
        />
      )}
    </div>
  );
}
