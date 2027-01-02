import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  CreditCard,
  GearSix,
  List,
  MagnifyingGlass,
  Plus,
  ShieldCheck,
  SignOut,
  SquaresFour,
  User,
  Users,
  X
} from '@phosphor-icons/react';
import UserAvatar from './UserAvatar';
import NotificationBell from './NotificationBell';
import { useAuth } from '../../hooks/useAuth.jsx';

const founderNav = [
  { to: '/dashboard/founder', label: 'Dashboard', icon: SquaresFour },
  { to: '/post-project', label: 'Post project', icon: Plus },
  { to: '/professionals', label: 'Browse talent', icon: Users },
  { to: '/settings', label: 'Settings', icon: GearSix }
];

const professionalNav = [
  { to: '/dashboard/professional', label: 'Dashboard', icon: SquaresFour },
  { to: '/projects', label: 'Browse projects', icon: MagnifyingGlass },
  { to: '/settings', label: 'Settings', icon: GearSix }
];

const settingsSubNav = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'billing', label: 'Billing', icon: CreditCard }
];

function SidebarContent({ role, onNavigate }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const items = role === 'founder' ? founderNav : professionalNav;
  const activeSettingsTab = new URLSearchParams(search).get('tab') || 'profile';

  const handleLogout = async () => {
    if (onNavigate) onNavigate();
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Brand */}
      <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
        <Link to="/" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="w-7 h-7 rounded-md bg-[#131B2B] text-[#CFEAE0] flex items-center justify-center font-display font-bold text-xs">
            S
          </div>
          <span className="font-display text-base font-bold tracking-tight text-[#131B2B]">
            SideStake
          </span>
        </Link>
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 text-slate-600 hover:text-[#131B2B] rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav aria-label="Dashboard navigation" className="flex-1 px-3 py-5 overflow-y-auto space-y-1">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-600">
          {role === 'founder' ? 'Founder workspace' : 'Pro workspace'}
        </p>
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.to;
          const isSettings = item.to === '/settings';
          return (
            <div key={item.to}>
              <Link
                to={item.to}
                onClick={onNavigate}
                aria-current={isActive && !isSettings ? 'page' : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#CFEAE0]/70 text-[#131B2B]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#131B2B]'
                }`}
              >
                <Icon
                  weight={isActive ? 'fill' : 'regular'}
                  className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#2F4A63]' : 'text-slate-600'}`}
                />
                <span>{item.label}</span>
              </Link>

              {isSettings && isActive && (
                <div className="mt-1 ml-4 pl-3 border-l border-slate-200 space-y-0.5">
                  {settingsSubNav.map((sub) => {
                    const SubIcon = sub.icon;
                    const subActive = activeSettingsTab === sub.id;
                    return (
                      <Link
                        key={sub.id}
                        to={`/settings?tab=${sub.id}`}
                        onClick={onNavigate}
                        aria-current={subActive ? 'page' : undefined}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                          subActive
                            ? 'bg-slate-100 text-[#131B2B]'
                            : 'text-slate-600 hover:text-[#131B2B] hover:bg-slate-50'
                        }`}
                      >
                        <SubIcon
                          weight={subActive ? 'fill' : 'regular'}
                          className={`w-3.5 h-3.5 flex-shrink-0 ${subActive ? 'text-[#2F4A63]' : 'text-slate-500'}`}
                        />
                        <span>{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Account Footer */}
      <div className="p-3 border-t border-slate-200 space-y-1 flex-shrink-0">
        <Link
          to="/settings"
          onClick={onNavigate}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <UserAvatar user={user} size="sm" />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#131B2B] truncate">
              {user?.name || 'Account'}
            </div>
            <div className="text-xs text-slate-600 truncate">
              {user?.email || (role === 'founder' ? 'Founder' : 'Weekend pro')}
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#131B2B] transition-colors"
        >
          <SignOut className="w-4 h-4 text-slate-600 flex-shrink-0" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}

function DashboardSidebar({ role, mobileOpen, onOpenMobile, onCloseMobile }) {
  return (
    <>
      {/* Desktop Fixed-Width Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white sticky top-0 h-screen z-40">
        <SidebarContent role={role} />
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#131B2B] text-[#CFEAE0] flex items-center justify-center font-display font-bold text-xs">
              S
            </div>
            <span className="font-display text-base font-bold text-[#131B2B]">
              SideStake
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <NotificationBell align="right" />
            <button
              type="button"
              onClick={onOpenMobile}
              aria-label="Open navigation menu"
              className="p-2 text-slate-700 hover:text-[#131B2B] rounded-lg hover:bg-slate-100"
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#131B2B]/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 shadow-lg">
            <SidebarContent role={role} onNavigate={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  );
}

export default DashboardSidebar;
