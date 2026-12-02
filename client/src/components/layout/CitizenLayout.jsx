import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { to: '/reports/new', label: 'Report a Problem', icon: 'add_location_alt' },
  { to: '/reports', label: 'My Reports', icon: 'assignment' },
];

// Exact match for most items. "My Reports" also stays active on /reports/:id
// detail pages, but not on /reports/new (which has its own nav item).
const isItemActive = (item, pathname) => {
  if (item.to === '/reports') {
    return (
      pathname === '/reports' ||
      (pathname.startsWith('/reports/') && pathname !== '/reports/new')
    );
  }
  return pathname === item.to;
};

export default function CitizenLayout({ title, children, headerRight }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinkClass = (isActive) =>
    `flex items-center gap-3 px-3 py-2.5 rounded text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-primary text-white'
        : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
    }`;

  // Plain JSX (not an inner component) so React doesn't remount the sidebar
  // on every render of CitizenLayout.
  const sidebarContent = (
    <>
      <div className="p-5 flex flex-col gap-6 flex-1 min-h-0 overflow-y-auto">
        <Link to="/dashboard" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <span className="w-9 h-9 rounded bg-primary text-white flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-xl">edit_road</span>
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-on-surface leading-none">STREET</span>
            <span className="text-xs text-outline mt-0.5">Citizen Portal</span>
          </div>
        </Link>

        <nav aria-label="Citizen Navigation" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const active = isItemActive(item, pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={navLinkClass(active)}
                onClick={() => setMobileOpen(false)}
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-outline-variant flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-sm font-semibold text-on-surface">
            {(user?.fullName || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-on-surface truncate">{user?.fullName || 'Citizen'}</p>
            <p className="text-xs text-outline truncate capitalize">{user?.role || 'citizen'}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Sign out"
          className="p-1.5 rounded text-outline hover:text-on-surface hover:bg-surface-container"
        >
          <span className="material-symbols-outlined text-xl">logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white border-r border-outline-variant">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white border-r border-outline-variant flex flex-col shadow-lg">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-outline-variant px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant text-on-surface"
            >
              <span className="material-symbols-outlined text-xl">menu</span>
            </button>
            <h1 className="font-semibold text-lg text-on-surface truncate">{title}</h1>
          </div>
          {headerRight && <div className="flex items-center gap-3 shrink-0">{headerRight}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}