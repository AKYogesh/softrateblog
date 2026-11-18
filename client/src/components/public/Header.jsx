import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Categories', path: '/blogs#categories' },
    { name: 'Industry Insights', path: '/insights' },
    { name: 'About Us', path: '/about' }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(15,23,42,0.05)] border-b border-crisp/40">
      <div className="h-16 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-6">
        
        {/* Brand Logo & Name */}
        <Link to="/" className="flex items-center gap-3 shrink-0 focus:outline-none">
          <img
            alt="TechPulse Brand Logo"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB22PKhgOBB6-96ft4kz1811DfJV770vm4T88yD-YtHkeZkrFlFOkRAIkRimCOvSkSZt7pHP6gcNUXaut3YA7Vu5UVc3a-i7LSEnjSfUY1b11R-zi0KHXQcI6jwn3SLpvZh0XeSs1Pjv4Nh0lLc9Ebz69r54I-yE62YpKV0XZO97LBIjJWrHP4RtN1hRKF1PCR-QbWF_MhLfh5nUSnVgWlfsVqMsdL2kdSI8_JSG4Q"
          />
          <span className="font-headline-sm text-headline-sm text-editorial-navy tracking-tight font-semibold">
            TechPulse
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`transition-colors text-body-ui ${
                isActive(link.path)
                  ? 'text-primary font-body-ui-medium font-medium'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Section: Search & CMS Link */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Search Input Desktop */}
          <form onSubmit={handleSearchSubmit} className="relative hidden sm:block w-48 lg:w-60">
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none">
              search
            </span>
            <input
              className="w-full bg-surface-container-low pl-9 pr-3 py-1.5 rounded-lg text-body-ui font-body-ui text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-primary border border-transparent focus:border-primary/20 transition-all"
              placeholder="Search publications..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Admin CMS Button */}
          <Link
            to="/admin/dashboard"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary hover:text-on-surface font-label-md text-label-md transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-base">tune</span>
            <span className="font-medium">Admin CMS</span>
          </Link>

          {/* Profile / Avatar */}
          <img
            alt={user ? user.name : "Profile"}
            className="w-8 h-8 rounded-full object-cover border border-crisp shadow-sm"
            src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuC5kJOOywsCEAfNASX2Y64jL-LvptSxw9nZfXB2ct1N84Whtyh5jgbe-Q-RsHkJb5wGZCTb6b5J5Mmf_cfXdfOPtWNS0bJeMHjP-aE6_ddTJIOHwO07mtKFE6lliozhdGalR-7PPy_ympfeFlNELTi_QmGzHVLBPqeX7pbbn_gvGJBKqpAUgBEgqw74b05pkfDbHNzkE6WaYX758V-eYcxUd8R7MHFZvg0_3MZnkgw"}
            title={user ? `Logged in as ${user.name}` : "TechPulse Staff"}
          />

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="xl:hidden p-1.5 text-editorial-navy hover:text-primary rounded-lg focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-b border-crisp px-6 py-4 shadow-lg animate-fadeIn">
          <form onSubmit={handleSearchSubmit} className="relative mb-4 sm:hidden">
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none">
              search
            </span>
            <input
              className="w-full bg-surface-container-low pl-9 pr-3 py-2 rounded-lg text-body-ui font-body-ui text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="Search publications..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`py-2 px-3 rounded-lg text-body-ui transition-colors ${
                  isActive(link.path)
                    ? 'bg-surface-container text-primary font-medium'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/admin/dashboard"
              className="py-2 px-3 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-between font-medium text-body-ui mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Admin CMS Workspace</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
