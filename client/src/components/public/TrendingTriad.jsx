import React from 'react';
import ArticleCard from './ArticleCard';

export default function TrendingTriad({ posts = [] }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="w-full py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-crisp/60">
          <div>
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">
              Selected Briefings
            </span>
            <h2 className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-semibold">
              Trending Architectural Analysis
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <ArticleCard key={post._id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
