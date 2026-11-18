import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' },
    { name: 'All Articles', path: '/admin/posts', icon: 'article' },
    { name: 'Write Article', path: '/admin/posts/new', icon: 'edit_square' },
    { name: 'News Discovery', path: '/admin/news', icon: 'radar', badge: 'Live' },
    { name: 'Categories', path: '/admin/categories', icon: 'category' },
    { name: 'Authors', path: '/admin/authors', icon: 'badge' },
  ];

  const isActive = (path) => {
    if (path === '/admin/posts' && location.pathname === '/admin/posts') return true;
    if (path === '/admin/posts/new' && location.pathname === '/admin/posts/new') return true;
    if (path !== '/admin/posts' && path !== '/admin/posts/new' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-cms-surface-subtle flex flex-col antialiased">
      
      {/* Top Admin Header Bar */}
      <header className="h-16 bg-surface-container-lowest border-b border-crisp px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="lg:hidden p-1.5 rounded-lg text-editorial-navy hover:bg-surface-container"
            aria-label="Toggle navigation drawer"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>

          <Link to="/" className="flex items-center gap-3">
            <img
              alt="TechPulse Brand Logo"
              className="h-7 w-auto object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB22PKhgOBB6-96ft4kz1811DfJV770vm4T88yD-YtHkeZkrFlFOkRAIkRimCOvSkSZt7pHP6gcNUXaut3YA7Vu5UVc3a-i7LSEnjSfUY1b11R-zi0KHXQcI6jwn3SLpvZh0XeSs1Pjv4Nh0lLc9Ebz69r54I-yE62YpKV0XZO97LBIjJWrHP4RtN1hRKF1PCR-QbWF_MhLfh5nUSnVgWlfsVqMsdL2kdSI8_JSG4Q"
            />
            <span className="font-headline-sm text-headline-sm text-editorial-navy font-semibold hidden sm:inline">
              TechPulse <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed uppercase tracking-wider font-semibold ml-1">CMS</span>
            </span>
          </Link>
        </div>

        {/* User profile & View Site */}
        <div className="flex items-center gap-4">
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-body-ui text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors text-sm font-medium"
          >
            <span className="material-symbols-outlined text-base">open_in_new</span>
            <span className="hidden sm:inline">View Public Website</span>
          </Link>

          <div className="h-6 w-px bg-crisp hidden sm:block"></div>

          <div className="flex items-center gap-3">
            <img
              src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuC5kJOOywsCEAfNASX2Y64jL-LvptSxw9nZfXB2ct1N84Whtyh5jgbe-Q-RsHkJb5wGZCTb6b5J5Mmf_cfXdfOPtWNS0bJeMHjP-aE6_ddTJIOHwO07mtKFE6lliozhdGalR-7PPy_ympfeFlNELTi_QmGzHVLBPqeX7pbbn_gvGJBKqpAUgBEgqw74b05pkfDbHNzkE6WaYX758V-eYcxUd8R7MHFZvg0_3MZnkgw"}
              alt={user?.name || "User"}
              className="w-8 h-8 rounded-full object-cover border border-crisp"
            />
            <div className="hidden md:block text-left">
              <p className="font-label-md text-label-md text-editorial-navy font-semibold leading-none">{user?.name || 'Administrator'}</p>
              <p className="font-label-sm text-label-sm text-outline capitalize">{user?.role || 'admin'}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 text-outline hover:text-status-danger rounded-lg hover:bg-error-container/20 transition-colors"
              title="Logout of CMS"
            >
              <span className="material-symbols-outlined text-xl">logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex">
        
        {/* Desktop Sidebar (260px) */}
        <aside className="w-64 bg-surface-container-lowest border-r border-crisp hidden lg:flex flex-col justify-between py-6 shrink-0">
          <div className="px-4 space-y-1">
            <div className="px-3 pb-3 mb-2 font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
              Editorial Studio
            </div>
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                      active ? 'bg-white text-primary' : 'bg-secondary-container text-on-secondary-container'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="px-4 pt-4 border-t border-crisp space-y-2">
            <Link
              to="/admin/posts/new"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:bg-editorial-navy text-on-primary rounded-lg text-sm font-medium shadow-sm transition-colors"
            >
              <span className="material-symbols-outlined text-base">add</span>
              <span>New Publication</span>
            </Link>
            <p className="text-[11px] text-outline text-center pt-2">
              TechPulse CMS v2.4 Enterprise
            </p>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-editorial-navy/60 backdrop-blur-sm"
              onClick={() => setMobileDrawerOpen(false)}
            ></div>
            <div className="relative w-64 max-w-[80%] bg-surface-container-lowest h-full shadow-2xl flex flex-col justify-between py-6 z-10">
              <div className="px-4 space-y-2">
                <div className="flex items-center justify-between pb-4 mb-2 border-b border-crisp">
                  <span className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">CMS Navigation</span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-1 rounded text-outline hover:text-on-surface"
                  >
                    <span className="material-symbols-outlined text-xl">close</span>
                  </button>
                </div>
                {navItems.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setMobileDrawerOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-xl">{item.icon}</span>
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-secondary-container text-on-secondary-container">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="px-4 pt-4 border-t border-crisp">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-error-container/20 text-status-danger font-medium text-sm"
                >
                  <span className="material-symbols-outlined text-base">logout</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Outlet Workspace */}
        <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full overflow-y-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}
