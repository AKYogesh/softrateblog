import React, { useState } from 'react';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="w-full py-16 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="rounded-2xl bg-gradient-to-br from-editorial-navy via-slate-900 to-editorial-navy p-8 lg:p-14 text-white relative overflow-hidden shadow-xl border border-white/10">
          
          {/* Subtle Vector Background Accents */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#abc7ff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-secondary-container font-label-sm text-label-sm uppercase tracking-widest mb-4 font-semibold">
                <span className="material-symbols-outlined text-xs">mail</span>
                The Weekly Executive Dispatch
              </span>
              <h2 className="font-headline-lg text-headline-lg text-white mb-3 font-semibold leading-tight">
                Essential Intelligence for Technology Leaders
              </h2>
              <p className="font-body-editorial text-body-editorial text-outline-variant max-w-xl leading-relaxed">
                Zero clickbait, zero superficial listicles. Every Thursday, receive two deep architecture teardowns and curated executive benchmarks read by over 45,000 CTOs, Staff Engineers, and VPs of Engineering.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    className="flex-1 px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-ui text-body-ui focus:outline-none focus:ring-2 focus:ring-secondary border-0"
                    placeholder="name@enterprise.com"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    className="px-6 py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-body-ui-medium text-body-ui-medium shrink-0 transition-colors shadow-sm"
                    type="submit"
                  >
                    Subscribe
                  </button>
                </div>

                <div className="flex items-center gap-2 text-outline-variant font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-xs text-status-success">verified_user</span>
                  <span>No sponsored spam. Unsubscribe with 1-click anytime.</span>
                </div>

                {submitted && (
                  <div className="p-3 rounded-lg bg-status-success/20 text-status-success font-label-md text-label-md border border-status-success/30 animate-fadeIn">
                    ✓ Check your inbox to confirm your executive subscription.
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
