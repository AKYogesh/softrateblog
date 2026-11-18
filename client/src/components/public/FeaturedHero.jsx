import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function FeaturedHero({ post }) {
  const [bookmarked, setBookmarked] = useState(false);

  if (!post) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'October 24, 2026';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const author = post.author || {};
  const category = post.category || {};
  const benchmarks = post.benchmarks || {
    reportName: 'Benchmark Report',
    version: 'v4.8-GA',
    headline: '410% throughput bump across 12-node clusters',
    efficiency: '88.4% Efficiency'
  };

  return (
    <section className="w-full py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Lead Content Pane */}
          <div className="lg:col-span-7 flex flex-col justify-between p-8 lg:p-12 rounded-xl bg-surface-container-lowest shadow-sm border border-crisp/60">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Link
                  to={`/category/${category.slug || 'ai-systems'}`}
                  className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm tracking-widest uppercase font-semibold hover:opacity-90 transition-opacity"
                >
                  {category.name || 'Enterprise AI'}
                </Link>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  {formatDate(post.publishedAt)}
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  {post.readingTime || '6 min read'}
                </span>
              </div>

              <Link to={`/article/${post.slug}`}>
                <h1 className="font-display-hero text-display-hero text-editorial-navy tracking-tight mb-5 hover:text-primary transition-colors cursor-pointer leading-[1.15]">
                  {post.title}
                </h1>
              </Link>

              <p className="font-body-editorial-lead text-body-editorial-lead text-on-surface-variant mb-8 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            {/* Author Credentials & CTA */}
            <div className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-crisp/40">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden shadow-sm border border-crisp/80">
                  <img
                    className="w-full h-full object-cover"
                    src={author.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYE6Coi2qHlGUCesLBQusm7rs1N11EJjatNPgsIq-X8OQ7P_H2mdSbLixVzWnPdt2125qFBBnJlY3LsQ2GKFJ7PjGRk_NO_KymcBRTx-Mj_ZSdk8x_drU7ImWSbCmcrFErjlXgYivPbUIYyK7xJKdQzS-n8euVZOXpkNt6UicBe-xBbtyRzXYMvUf4CL7x-DEZ2AVsbrBWXxC1kZBLpi43fhEgLHIKRgIAwODNNys'}
                    alt={author.name || 'Author'}
                  />
                </div>
                <div>
                  <p className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
                    {author.name || 'Dr. Elena Vance'}
                  </p>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    {author.role || 'Chief Systems Architect, TechPulse Research'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Bookmark article"
                  onClick={() => setBookmarked(!bookmarked)}
                  className="w-10 h-10 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors border border-crisp"
                >
                  <span className={`material-symbols-outlined text-lg ${bookmarked ? 'text-primary' : ''}`}>
                    {bookmarked ? 'bookmark' : 'bookmark_border'}
                  </span>
                </button>
                <Link
                  to={`/article/${post.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-body-ui-medium text-body-ui-medium hover:bg-editorial-navy shadow-sm transition-all"
                >
                  <span>Read Full Essay</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Lead Visual Banner with Inset Telemetry Metric */}
          <div className="lg:col-span-5 relative group min-h-[380px] lg:min-h-full rounded-xl overflow-hidden shadow-sm border border-crisp/60">
            <div
              className="bg-cover bg-center absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('${post.featuredImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvnvAQD2jhNA9N7aJqaafuQ2DY-hXiulUpnvCUzd-8TR5tAgQIdE6OYnwl4xgGTtiAALSWM_Z0EZpJbR0RGjnTqlGubWt7o3_6l_bcTvt7KUKIgbFHUQ16luOjJEf6Khh8cXWvQiJDydnnziltOjDl5DN6Zq9hs1q5Hrqr8J-Sfush15HkiFZc6tOO4289bciELbklcGfU7BCEVMhey_eExukSkenwVKJ_xeFV80'}')`
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-editorial-navy/90 via-editorial-navy/30 to-transparent"></div>
            
            {/* Inset Metric Card */}
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-lg bg-surface/90 backdrop-blur-md shadow-md border border-crisp/60">
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
                  {benchmarks.reportName || 'Benchmark Report'}
                </span>
                <span className="font-code-inline text-code-inline text-secondary font-semibold">
                  {benchmarks.version || 'v4.8-GA'}
                </span>
              </div>
              <p className="font-headline-sm text-headline-sm text-editorial-navy mb-2 font-semibold">
                {benchmarks.headline || '410% throughput bump across 12-node clusters'}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                  <div className="w-4/5 h-full bg-primary rounded-full"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                  {benchmarks.efficiency || '88.4% Efficiency'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
