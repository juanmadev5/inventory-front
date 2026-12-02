import { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { useAuth } from '../hooks/useAuth';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppLayout() {
  const { isAuthenticated } = useAuth();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // requireAuthLoader only runs on navigation; this covers a session that ends while a
  // page is open (logout, or a refresh that failed after the 7-day limit).
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-text md:flex-row">
      <Sidebar isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onToggleNav={() => setIsMobileNavOpen((isOpen) => !isOpen)} />
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-5 px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
