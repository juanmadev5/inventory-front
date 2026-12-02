import { createBrowserRouter } from 'react-router-dom';
import { LoginPage } from '../features/auth/components/LoginPage';
import { AppLayout } from '../shared/components/AppLayout';
import { DashboardPage } from '../features/dashboard/components/DashboardPage';
import { RouteErrorBoundary } from '../shared/components/RouteErrorBoundary';
import { ROUTES } from '../shared/config/routes';
import { redirectIfAuthenticatedLoader, requireAuthLoader } from '../shared/routing/guards';

/** Child paths are relative to the layout route, so the leading "/" is dropped. */
function childPath(path: string): string {
  return path.slice(1);
}

/**
 * Every screen behind the layout is lazy: its own chunk, fetched the first time it is
 * visited. Only the login and the home screen ship in the initial bundle.
 */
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
      {
        path: childPath(ROUTES.categories),
        lazy: () =>
          import('../features/categories/components/CategoryListPage').then((module) => ({
            Component: module.CategoryListPage,
          })),
      },
      {
        path: childPath(ROUTES.products),
        lazy: () =>
          import('../features/products/components/ProductListPage').then((module) => ({
            Component: module.ProductListPage,
          })),
      },
      {
        path: childPath(ROUTES.warehouses),
        lazy: () =>
          import('../features/warehouses/components/WarehouseListPage').then((module) => ({
            Component: module.WarehouseListPage,
          })),
      },
      {
        path: childPath(ROUTES.stockLevels),
        lazy: () =>
          import('../features/stock-levels/components/StockLevelListPage').then((module) => ({
            Component: module.StockLevelListPage,
          })),
      },
      {
        path: childPath(ROUTES.stockMovements),
        lazy: () =>
          import('../features/stock-movements/components/StockMovementListPage').then((module) => ({
            Component: module.StockMovementListPage,
          })),
      },
      {
        path: childPath(ROUTES.stockAlerts),
        lazy: () =>
          import('../features/stock-alerts/components/StockAlertsPage').then((module) => ({
            Component: module.StockAlertsPage,
          })),
      },
      {
        path: childPath(ROUTES.suppliers),
        lazy: () =>
          import('../features/suppliers/components/SupplierListPage').then((module) => ({
            Component: module.SupplierListPage,
          })),
      },
      {
        path: childPath(ROUTES.purchaseOrders),
        lazy: () =>
          import('../features/purchase-orders/components/PurchaseOrderListPage').then((module) => ({
            Component: module.PurchaseOrderListPage,
          })),
      },
      {
        path: childPath(ROUTES.purchaseOrderDetail),
        lazy: () =>
          import('../features/purchase-orders/components/PurchaseOrderDetailPage').then(
            (module) => ({ Component: module.PurchaseOrderDetailPage }),
          ),
      },
      {
        path: childPath(ROUTES.customers),
        lazy: () =>
          import('../features/customers/components/CustomerListPage').then((module) => ({
            Component: module.CustomerListPage,
          })),
      },
      {
        path: childPath(ROUTES.salesOrders),
        lazy: () =>
          import('../features/sales-orders/components/SalesOrderListPage').then((module) => ({
            Component: module.SalesOrderListPage,
          })),
      },
      {
        path: childPath(ROUTES.salesOrderDetail),
        lazy: () =>
          import('../features/sales-orders/components/SalesOrderDetailPage').then((module) => ({
            Component: module.SalesOrderDetailPage,
          })),
      },
      {
        path: childPath(ROUTES.cycleCounts),
        lazy: () =>
          import('../features/cycle-counts/components/CycleCountListPage').then((module) => ({
            Component: module.CycleCountListPage,
          })),
      },
      {
        path: childPath(ROUTES.cycleCountDetail),
        lazy: () =>
          import('../features/cycle-counts/components/CycleCountDetailPage').then((module) => ({
            Component: module.CycleCountDetailPage,
          })),
      },
      {
        path: childPath(ROUTES.reporting),
        lazy: () =>
          import('../features/reporting/components/ReportingPage').then((module) => ({
            Component: module.ReportingPage,
          })),
      },
      {
        path: childPath(ROUTES.auditTrail),
        lazy: () =>
          import('../features/audit-trail/components/AuditTrailPage').then((module) => ({
            Component: module.AuditTrailPage,
          })),
      },
      {
        path: childPath(ROUTES.users),
        lazy: () =>
          import('../features/users/components/UserListPage').then((module) => ({
            Component: module.UserListPage,
          })),
      },
      {
        path: childPath(ROUTES.webhooks),
        lazy: () =>
          import('../features/webhooks/components/WebhookListPage').then((module) => ({
            Component: module.WebhookListPage,
          })),
      },
    ],
  },
]);
