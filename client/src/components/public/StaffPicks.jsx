import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function StaffPicks({ picks = [] }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadReport = (e) => {
    e.preventDefault();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 4000);
  };

  return (
    <div className="space-y-8">
      
      {/* Staff Picks Ranking Block */}
      <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm border border-crisp/60">
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-crisp/60">
          <h3 className="font-headline-sm text-headline-sm text-editorial-navy flex items-center gap-2 font-semibold">
            <span className="material-symbols-outlined text-primary text-xl">workspace_premium</span>
            Editor's Top Picks
          </h3>
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-medium">
            This Week
          </span>
        </div>

        <div className="space-y-6">
          {picks.slice(0, 3).map((item, index) => {
            const num = (index + 1).toString().padStart(2, '0');
            const category = item.category?.name || 'Architecture';
            const author = item.author?.name || 'TechPulse Fellow';

            return (
              <Link
                key={item._id || index}
                to={`/article/${item.slug}`}
                className="flex items-start gap-4 group cursor-pointer block"
              >
                <span className="font-headline-lg text-headline-lg text-primary/30 group-hover:text-primary font-bold transition-colors shrink-0 select-none">
                  {num}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">
                    {category}
                  </span>
                  <h4 className="font-headline-sm text-headline-sm text-editorial-navy group-hover:text-primary transition-colors mt-0.5 mb-1.5 leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    By {author} • {item.readingTime || '8 min read'}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Enterprise Intelligence Telemetry Box */}
      <div className="p-6 rounded-xl bg-editorial-navy text-on-primary shadow-sm relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-primary/20 blur-2xl pointer-events-none"></div>
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-secondary text-xl">analytics</span>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
            TechPulse Radar 2026
          </span>
        </div>
        <h4 className="font-headline-md text-headline-md text-white mb-2 font-semibold">
          Quarterly Architecture Report
        </h4>
        <p className="font-body-ui text-body-ui text-outline-variant mb-6 leading-relaxed">
          Download our 68-page peer-reviewed analysis on modern stateful microservices and generative AI infrastructure costs.
        </p>

        <div className="p-3.5 rounded-lg bg-white/5 backdrop-blur-sm mb-6 flex items-center justify-between border border-white/10">
          <div>
            <p className="font-label-md text-label-md text-white font-medium">PDF Edition • 14.2 MB</p>
            <p className="font-label-sm text-label-sm text-outline-variant">Free for verified engineering emails</p>
          </div>
          <span className="material-symbols-outlined text-secondary">download</span>
        </div>

        {downloaded ? (
          <div className="w-full py-2.5 px-4 rounded-lg bg-status-success/20 text-status-success font-body-ui-medium text-body-ui-medium text-center">
            ✓ Report dispatched to downloads
          </div>
        ) : (
          <button
            type="button"
            onClick={handleDownloadReport}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-secondary text-on-secondary font-body-ui-medium text-body-ui-medium hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-colors shadow-sm"
          >
            <span>Access Research Whitepaper</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </button>
        )}
      </div>

      {/* Live Contributor Callout */}
      <div className="p-6 rounded-xl bg-surface-container-low shadow-sm border border-crisp/60">
        <h4 className="font-headline-sm text-headline-sm text-editorial-navy mb-2 font-semibold">
          Write for TechPulse
        </h4>
        <p className="font-body-ui text-body-ui text-on-surface-variant mb-4 leading-relaxed">
          We pay standard enterprise honorariums for rigorous, peer-reviewed engineering post-mortems and architecture breakdowns.
        </p>
        <Link to="/about" className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary hover:underline font-medium">
          <span>Read submission standards</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>
    </div>
  );
}
