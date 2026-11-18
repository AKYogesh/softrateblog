import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import FeaturedHero from '../../components/public/FeaturedHero';
import TrendingTriad from '../../components/public/TrendingTriad';
import CategoryRibbon from '../../components/public/CategoryRibbon';
import ChronologicalFeed from '../../components/public/ChronologicalFeed';
import StaffPicks from '../../components/public/StaffPicks';
import NewsletterBanner from '../../components/public/NewsletterBanner';

export default function HomePage() {
  const [featuredPost, setFeaturedPost] = useState(null);
  const [trendingPosts, setTrendingPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [feedPosts, setFeedPosts] = useState([]);
  const [editorsPicks, setEditorsPicks] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featRes, trendRes, catRes, feedRes, picksRes] = await Promise.all([
          api.getFeaturedPost(),
          api.getTrendingPosts(),
          api.getCategories(),
          api.getPosts({ page: 1, limit: 6, sort: 'newest' }),
          api.getEditorsPicks()
        ]);

        if (featRes.success) setFeaturedPost(featRes.data);
        if (trendRes.success) setTrendingPosts(trendRes.data);
        if (catRes.success) setCategories(catRes.data);
        if (feedRes.success) {
          setFeedPosts(feedRes.data);
          setHasMore(feedRes.page < feedRes.pages);
        }
        if (picksRes.success) setEditorsPicks(picksRes.data);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setInitialLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    try {
      const res = await api.getPosts({ page: nextPage, limit: 6, sort: 'newest' });
      if (res.success && res.data) {
        setFeedPosts(prev => [...prev, ...res.data]);
        setPage(nextPage);
        setHasMore(res.page < res.pages);
      }
    } catch (err) {
      console.error('Error loading more posts:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="w-full min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="font-label-md text-label-md text-on-surface-variant">
            Loading TechPulse Editorial Intelligence...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Editorial Ticker & Meta Strip */}
      <section className="w-full bg-surface-container-lowest shadow-sm py-3 border-b border-crisp/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Dispatch 402
            </span>
            <span className="font-body-ui text-body-ui text-on-surface truncate max-w-xl">
              Global cloud spending hits record quarterly velocity amid autonomous agent deployments
            </span>
          </div>
          <div className="flex items-center gap-6 text-on-surface-variant font-label-md text-label-md">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-primary">schedule</span>
              Updated 18 min ago
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-secondary">insights</span>
              34,820 Active Readers
            </span>
          </div>
        </div>
      </section>

      {/* Featured Hero Article */}
      <FeaturedHero post={featuredPost} />

      {/* Trending Architectural Analysis Triad */}
      <TrendingTriad posts={trendingPosts} />

      {/* Category Exploration Ribbon */}
      <CategoryRibbon categories={categories} />

      {/* Dual Layout: Chronological Feed (8 cols) + Staff Picks (4 cols) */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left 8 Cols: Latest Feed */}
            <div className="lg:col-span-8">
              <ChronologicalFeed
                posts={feedPosts}
                onLoadMore={handleLoadMore}
                hasMore={hasMore}
                loading={loadingMore}
              />
            </div>

            {/* Right 4 Cols: Staff Picks & Telemetry */}
            <div className="lg:col-span-4">
              <StaffPicks picks={editorsPicks} />
            </div>

          </div>
        </div>
      </section>

      {/* Corporate Newsletter Banner */}
      <NewsletterBanner />
    </div>
  );
}
