import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import ArticleCard from '../../components/public/ArticleCard';

export default function InsightsPage() {
  const [trendingPosts, setTrendingPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const [trendRes, catRes] = await Promise.all([
          api.getTrendingPosts(),
          api.getCategories()
        ]);
        if (trendRes.success) setTrendingPosts(trendRes.data);
        if (catRes.success) setCategories(catRes.data);
      } catch (err) {
        console.error('Error fetching insights:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
      <div className="mb-12">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
          Industry Intelligence & Radar
        </span>
        <h1 className="font-headline-lg text-headline-lg text-editorial-navy mt-1 mb-3 font-semibold">
          Technology Systems Telemetry
        </h1>
        <p className="font-body-editorial text-body-editorial text-on-surface-variant max-w-2xl leading-relaxed">
          Aggregated engineering benchmarks, cross-cluster latency audits, and autonomous pipeline telemetry.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <p className="font-label-sm text-label-sm text-outline uppercase font-semibold">Active Engineering Readers</p>
          <p className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-bold">45,820</p>
          <span className="text-status-success font-label-sm text-label-sm font-medium">↑ 18.4% quarterly growth</span>
        </div>
        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <p className="font-label-sm text-label-sm text-outline uppercase font-semibold">Peer-Reviewed Papers</p>
          <p className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-bold">84</p>
          <span className="text-primary font-label-sm text-label-sm font-medium">Across 6 domain tracks</span>
        </div>
        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <p className="font-label-sm text-label-sm text-outline uppercase font-semibold">Inference Cluster Efficiency</p>
          <p className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-bold">88.4%</p>
          <span className="text-secondary font-label-sm text-label-sm font-medium">12-Node vLLM Benchmark</span>
        </div>
        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <p className="font-label-sm text-label-sm text-outline uppercase font-semibold">Telemetry Freshness</p>
          <p className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-bold">99.98%</p>
          <span className="text-outline font-label-sm text-label-sm font-medium">Real-time RSS & Crawler</span>
        </div>
      </div>

      {/* Trending Dossiers */}
      <div>
        <h2 className="font-headline-md text-headline-md text-editorial-navy mb-8 font-semibold">
          Current Priority Dossiers
        </h2>
        {loading ? (
          <div className="py-12 flex justify-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingPosts.map((post) => (
              <ArticleCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
