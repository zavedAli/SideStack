import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.jsx';
import DashboardSidebar from './DashboardSidebar';
import NotificationBell from './NotificationBell';
import PageTransition from './PageTransition';

function DashboardLayout() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7FAFB] flex flex-col lg:flex-row">
      <DashboardSidebar
        role={user?.role || 'professional'}
        mobileOpen={sidebarOpen}
        onOpenMobile={() => setSidebarOpen(true)}
        onCloseMobile={() => setSidebarOpen(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop top-right notification bar */}
        <div className="hidden lg:flex sticky top-0 z-30 h-14 items-center justify-end px-10 bg-[#F7FAFB]/90 backdrop-blur-sm border-b border-slate-200/60">
          <NotificationBell />
        </div>
        <div className="flex-1">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </div>
      </div>
    </div>
  );
}

export function MaybeDashboardLayout() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <DashboardLayout />;
  }
  return (
    <PageTransition>
      <Outlet />
    </PageTransition>
  );
}

export default DashboardLayout;
