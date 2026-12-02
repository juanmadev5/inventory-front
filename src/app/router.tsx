import { createBrowserRouter } from 'react-router-dom';
import { AuditTrailPage } from '../features/audit-trail/components/AuditTrailPage';
import { LoginPage } from '../features/auth/components/LoginPage';
import { CategoryListPage } from '../features/categories/components/CategoryListPage';
import { CustomerListPage } from '../features/customers/components/CustomerListPage';
import { CycleCountDetailPage } from '../features/cycle-counts/components/CycleCountDetailPage';
import { CycleCountListPage } from '../features/cycle-counts/components/CycleCountListPage';
import { ProductListPage } from '../features/products/components/ProductListPage';
import { PurchaseOrderDetailPage } from '../features/purchase-orders/components/PurchaseOrderDetailPage';
import { PurchaseOrderListPage } from '../features/purchase-orders/components/PurchaseOrderListPage';
import { ReportingPage } from '../features/reporting/components/ReportingPage';
import { SalesOrderDetailPage } from '../features/sales-orders/components/SalesOrderDetailPage';
import { SalesOrderListPage } from '../features/sales-orders/components/SalesOrderListPage';
import { StockAlertsPage } from '../features/stock-alerts/components/StockAlertsPage';
import { StockLevelListPage } from '../features/stock-levels/components/StockLevelListPage';
import { StockMovementListPage } from '../features/stock-movements/components/StockMovementListPage';
import { SupplierListPage } from '../features/suppliers/components/SupplierListPage';
import { UserListPage } from '../features/users/components/UserListPage';
import { WarehouseListPage } from '../features/warehouses/components/WarehouseListPage';
import { WebhookListPage } from '../features/webhooks/components/WebhookListPage';
import { AppLayout } from '../shared/components/AppLayout';
import { DashboardPage } from '../features/dashboard/components/DashboardPage';
import { RouteErrorBoundary } from '../shared/components/RouteErrorBoundary';
import { ROUTES } from '../shared/config/routes';
import { redirectIfAuthenticatedLoader, requireAuthLoader } from '../shared/routing/guards';

/** Child paths are relative to the layout route, so the leading "/" is dropped. */
function childPath(path: string): string {
  return path.slice(1);
}

export const router = createBrowserRouter([
  {
    path: ROUTES.login,
    element: <LoginPage />,
    loader: redirectIfAuthenticatedLoader,
  },
  {
    path: ROUTES.dashboard,
    element: <AppLayout />,
    loader: requireAuthLoader,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: childPath(ROUTES.categories), element: <CategoryListPage /> },
      { path: childPath(ROUTES.products), element: <ProductListPage /> },
      { path: childPath(ROUTES.warehouses), element: <WarehouseListPage /> },
      { path: childPath(ROUTES.stockLevels), element: <StockLevelListPage /> },
      { path: childPath(ROUTES.stockMovements), element: <StockMovementListPage /> },
      { path: childPath(ROUTES.stockAlerts), element: <StockAlertsPage /> },
      { path: childPath(ROUTES.suppliers), element: <SupplierListPage /> },
      { path: childPath(ROUTES.purchaseOrders), element: <PurchaseOrderListPage /> },
      { path: childPath(ROUTES.purchaseOrderDetail), element: <PurchaseOrderDetailPage /> },
      { path: childPath(ROUTES.customers), element: <CustomerListPage /> },
      { path: childPath(ROUTES.salesOrders), element: <SalesOrderListPage /> },
      { path: childPath(ROUTES.salesOrderDetail), element: <SalesOrderDetailPage /> },
      { path: childPath(ROUTES.cycleCounts), element: <CycleCountListPage /> },
      { path: childPath(ROUTES.cycleCountDetail), element: <CycleCountDetailPage /> },
      { path: childPath(ROUTES.reporting), element: <ReportingPage /> },
      { path: childPath(ROUTES.auditTrail), element: <AuditTrailPage /> },
      { path: childPath(ROUTES.users), element: <UserListPage /> },
      { path: childPath(ROUTES.webhooks), element: <WebhookListPage /> },
    ],
  },
]);
