import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-12 py-16">
      <div className="space-y-4 mb-12">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">
          About TechPulse
        </span>
        <h1 className="font-headline-lg text-headline-lg text-editorial-navy font-semibold">
          Authoritative Engineering Intelligence for Enterprise Systems
        </h1>
        <p className="font-body-editorial-lead text-body-editorial-lead text-on-surface-variant leading-relaxed">
          TechPulse is an independent technical publication and research repository examining systems architecture, artificial intelligence, and hyperscale engineering operations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <span className="material-symbols-outlined text-primary text-3xl mb-3">verified</span>
          <h3 className="font-headline-sm text-headline-sm text-editorial-navy mb-2 font-semibold">Peer-Reviewed Rigor</h3>
          <p className="font-body-ui text-body-ui text-on-surface-variant leading-relaxed text-sm">
            Every architectural teardown and benchmark is reviewed by practicing staff infrastructure engineers before publication.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <span className="material-symbols-outlined text-secondary text-3xl mb-3">terminal</span>
          <h3 className="font-headline-sm text-headline-sm text-editorial-navy mb-2 font-semibold">Zero Clickbait</h3>
          <p className="font-body-ui text-body-ui text-on-surface-variant leading-relaxed text-sm">
            We reject superficial listicles and corporate marketing fluff in favor of empirical benchmarks, kernel traces, and verified failure post-mortems.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <span className="material-symbols-outlined text-tertiary text-3xl mb-3">rss_feed</span>
          <h3 className="font-headline-sm text-headline-sm text-editorial-navy mb-2 font-semibold">Attributable Sources</h3>
          <p className="font-body-ui text-body-ui text-on-surface-variant leading-relaxed text-sm">
            Our news crawler integrates with primary engineering blogs and research repositories, maintaining canonical attribution across all external analyses.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm space-y-6">
        <h2 className="font-headline-md text-headline-md text-editorial-navy font-semibold">Editorial Standards</h2>
        <p className="font-body-editorial text-body-editorial text-on-surface leading-loose">
          Our contributors are principal engineers, research fellows, and VP-level technologists across distributed systems, cloud security, and cognitive computing. Submissions are judged on empirical repeatability, mathematical clarity, and architectural integrity.
        </p>
        <div className="pt-4 flex flex-wrap gap-4">
          <Link to="/blogs" className="px-5 py-2.5 bg-primary text-on-primary rounded-lg font-label-md text-label-md font-medium hover:bg-editorial-navy transition-colors">
            Read Editorial Archive
          </Link>
          <Link to="/admin/dashboard" className="px-5 py-2.5 bg-surface-container text-primary rounded-lg font-label-md text-label-md font-medium hover:bg-surface-container-high transition-colors">
            Access CMS Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
