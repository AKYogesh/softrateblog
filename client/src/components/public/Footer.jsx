import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="w-full bg-cms-surface-subtle shadow-[0_-1px_4px_rgba(15,23,42,0.03)] border-t border-crisp/60 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                alt="TechPulse Brand Logo"
                className="h-7 w-auto object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB22PKhgOBB6-96ft4kz1811DfJV770vm4T88yD-YtHkeZkrFlFOkRAIkRimCOvSkSZt7pHP6gcNUXaut3YA7Vu5UVc3a-i7LSEnjSfUY1b11R-zi0KHXQcI6jwn3SLpvZh0XeSs1Pjv4Nh0lLc9Ebz69r54I-yE62YpKV0XZO97LBIjJWrHP4RtN1hRKF1PCR-QbWF_MhLfh5nUSnVgWlfsVqMsdL2kdSI8_JSG4Q"
              />
              <span className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">TechPulse</span>
            </div>
            <p className="font-body-ui text-body-ui text-on-surface-variant leading-relaxed">
              The definitive enterprise journal examining systems architecture, artificial intelligence, and engineering operations at scale.
            </p>
          </div>

          {/* Col 2: Editorial Topics */}
          <div>
            <h4 className="font-label-md text-label-md text-on-surface uppercase mb-4 tracking-wider font-semibold">
              Editorial Topics
            </h4>
            <ul className="space-y-2">
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/category/cloud-arch">Systems Architecture</Link>
              </li>
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/category/ai-systems">Enterprise AI</Link>
              </li>
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/category/cybersecurity">Cloud Security</Link>
              </li>
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/category/engineering-ops">DevOps Strategy</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Publication */}
          <div>
            <h4 className="font-label-md text-label-md text-on-surface uppercase mb-4 tracking-wider font-semibold">
              Publication
            </h4>
            <ul className="space-y-2">
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/about">About the Team</Link>
              </li>
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/about">Editorial Standards</Link>
              </li>
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/blogs">Article Archive</Link>
              </li>
              <li className="font-body-ui text-body-ui text-on-surface-variant hover:text-on-surface transition-colors">
                <Link to="/blogs#categories">Topic Taxonomy</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="font-label-md text-label-md text-on-surface uppercase mb-4 tracking-wider font-semibold">
              Enterprise Intelligence
            </h4>
            <p className="font-body-ui text-body-ui text-on-surface-variant mb-3">
              Subscribe to bi-weekly executive briefings on enterprise technology strategy.
            </p>
            {subscribed ? (
              <div className="p-2.5 rounded-lg bg-status-success/10 text-status-success text-label-md font-label-md">
                ✓ Check your inbox for confirmation.
              </div>
            ) : (
              <form onSubmit={handleJoin} className="flex gap-2">
                <input
                  className="w-full bg-surface-container-low px-3 py-1.5 rounded-lg text-body-ui font-body-ui text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-primary border border-crisp"
                  placeholder="work@enterprise.com"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  className="px-3 py-1.5 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:bg-editorial-navy transition-colors shrink-0"
                  type="submit"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-crisp flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-label-sm text-label-sm text-on-surface-variant">
            © 2026 TechPulse Enterprise Media Group. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface">
              Privacy Policy
            </Link>
            <Link to="/about" className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface">
              Terms of Service
            </Link>
            <Link to="/about" className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface">
              Security Disclosures
            </Link>
            <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="font-label-sm text-label-sm text-primary hover:underline">
              XML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
