import React, { useState, useEffect } from 'react';

export default function TableOfContents({ sections = [] }) {
  const [activeSection, setActiveSection] = useState('');
  const [scrollPercent, setScrollPercent] = useState(0);
  const [sidebarEmail, setSidebarEmail] = useState('');
  const [sidebarSubscribed, setSidebarSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        const percent = Math.round((document.documentElement.scrollTop / docHeight) * 100);
        setScrollPercent(Math.min(100, Math.max(0, percent)));
      }

      // Check which section is currently visible
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const handleSidebarSubscribe = (e) => {
    e.preventDefault();
    if (sidebarEmail && sidebarEmail.includes('@')) {
      setSidebarSubscribed(true);
      setSidebarEmail('');
      setTimeout(() => setSidebarSubscribed(false), 4000);
    }
  };

  const defaultSections = [
    { id: 'introduction', title: 'Introduction & Physical Constraints' },
    { id: 'kv-cache-optimization', title: 'KV Cache Optimizations & PagedAttention' },
    { id: 'latency-benchmarks', title: 'Empirical Serving Paradigms (Table)' },
    { id: 'resilience-fallbacks', title: 'Production Fallback Checklist' }
  ];

  const displaySections = sections.length > 0 ? sections : defaultSections;

  return (
    <aside className="hidden lg:block lg:col-span-3">
      <div className="sticky top-28 space-y-6">
        
        {/* Reading TOC Panel */}
        <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm border border-crisp/70">
          <h3 className="font-label-md text-label-md uppercase tracking-wider text-outline mb-4 flex items-center justify-between font-semibold">
            <span>Contents Outline</span>
            <span className="material-symbols-outlined text-base">format_list_bulleted</span>
          </h3>

          <nav className="space-y-3 font-body-ui text-body-ui">
            {displaySections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`toc-link block pl-3 -ml-[25px] transition-all text-sm leading-snug ${
                    isActive
                      ? 'text-primary font-body-ui-medium font-medium border-l-2 border-primary'
                      : 'text-on-surface-variant hover:text-on-surface border-l-2 border-transparent'
                  }`}
                >
                  {sec.title}
                </a>
              );
            })}
          </nav>

          {/* Reading Completeness Bar */}
          <div className="mt-6 pt-5 border-t border-crisp/80">
            <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant mb-2">
              <span>Reading Completeness</span>
              <span className="font-medium text-on-surface">{scrollPercent}%</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-secondary h-full transition-all duration-200"
                style={{ width: `${scrollPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Editorial Executive Newsletter Card */}
        <div className="p-6 rounded-xl bg-surface-container-low border border-crisp/50 relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <span className="inline-block px-2.5 py-0.5 rounded bg-surface text-secondary font-label-sm text-label-sm font-semibold uppercase tracking-wider">
              Weekly Briefing
            </span>
            <h4 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
              Systems Pulse Executive
            </h4>
            <p className="font-body-ui text-body-ui text-on-surface-variant leading-relaxed text-sm">
              Direct infrastructure teardowns and model benchmarks delivered every Tuesday.
            </p>

            {sidebarSubscribed ? (
              <div className="p-2.5 rounded-lg bg-status-success/20 text-status-success text-label-sm font-label-sm text-center">
                ✓ Confirmed. Check your inbox.
              </div>
            ) : (
              <form onSubmit={handleSidebarSubscribe} className="pt-2 space-y-2">
                <input
                  className="w-full bg-surface-container-lowest px-3 py-2 rounded-lg text-body-ui font-body-ui text-on-surface placeholder:text-outline border border-crisp focus:outline-none focus:ring-1 focus:ring-primary text-sm"
                  placeholder="name@enterprise.com"
                  type="email"
                  required
                  value={sidebarEmail}
                  onChange={(e) => setSidebarEmail(e.target.value)}
                />
                <button
                  className="w-full py-2 bg-primary hover:bg-editorial-navy text-on-primary font-label-md text-label-md rounded-lg transition-colors font-body-ui-medium shadow-sm text-sm"
                  type="submit"
                >
                  Subscribe Privately
                </button>
              </form>
            )}

            <p className="text-[10px] text-outline text-center">Zero marketing fluff. Unsubscribe in one click.</p>
          </div>
        </div>

      </div>
    </aside>
  );
}
