import React from 'react';
import { Link } from 'react-router-dom';

export default function CategoryRibbon({ categories = [] }) {
  if (!categories || categories.length === 0) return null;

  return (
    <section className="w-full py-10 bg-surface-container-low border-y border-crisp/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
              Topic Exploration
            </span>
            <h2 className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-semibold">
              Explore By Technology Discipline
            </h2>
          </div>
          <p className="font-body-ui text-body-ui text-on-surface-variant max-w-md leading-relaxed">
            Curated deep-dives, whitepapers, and operational teardowns categorized across current enterprise stacks.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id || cat.slug}
              to={`/category/${cat.slug}`}
              className="p-5 rounded-xl bg-surface-container-lowest hover:bg-primary hover:text-on-primary transition-all duration-200 group flex flex-col justify-between shadow-sm border border-crisp/60"
            >
              <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary-container flex items-center justify-center text-primary group-hover:text-on-primary transition-colors mb-4">
                <span className="material-symbols-outlined text-xl">
                  {cat.icon || 'auto_stories'}
                </span>
              </div>
              <div>
                <h4 className="font-headline-sm text-headline-sm text-editorial-navy group-hover:text-on-primary mb-1 font-semibold">
                  {cat.name}
                </h4>
                <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-on-primary/80">
                  {cat.articleCount || 0} Articles
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
