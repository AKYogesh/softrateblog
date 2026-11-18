import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import ArticleCard from '../../components/public/ArticleCard';

export default function CategoryPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [subtopicFilter, setSubtopicFilter] = useState('all');
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    const fetchCategoryData = async () => {
      setLoading(true);
      try {
        const res = await api.getCategoryBySlug(slug, { page: 1, limit: 12 });
        if (res.success) {
          setCategory(res.category);
          setPosts(res.data);
          setTotal(res.total);
        }
      } catch (err) {
        console.error('Error fetching category:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryData();
  }, [slug]);

  if (loading) {
    return (
      <div className="w-full min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="font-headline-lg text-headline-lg text-editorial-navy mb-4 font-semibold">Category Not Found</h2>
        <p className="font-body-ui text-body-ui text-on-surface-variant mb-6">The requested technology category does not exist or has been reorganized.</p>
        <Link to="/blogs" className="px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md">
          Return to Blog Archive
        </Link>
      </div>
    );
  }

  const leadStory = posts[0];
  const secondaryStories = posts.slice(1, 4);
  const remainingStories = posts.slice(4);

  return (
    <div className="w-full relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute top-40 left-1/3 w-80 h-80 bg-surface-variant/40 rounded-full blur-3xl pointer-events-none -z-10"></div>

        {/* 1. Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant mb-8">
          <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">home</span>
            <span>Home</span>
          </Link>
          <span className="material-symbols-outlined text-xs text-outline">chevron_right</span>
          <Link to="/blogs" className="hover:text-primary transition-colors">Categories</Link>
          <span className="material-symbols-outlined text-xs text-outline">chevron_right</span>
          <span className="text-on-surface font-body-ui-medium font-medium">{category.name}</span>
        </nav>

        {/* 2. Category Hero Section */}
        <header className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 bg-surface-container-lowest p-8 lg:p-12 rounded-xl shadow-sm border border-crisp/60 relative overflow-hidden">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm tracking-wider uppercase font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                Technical Domain Dossier
              </div>

              <h1 className="font-display-hero text-display-hero text-editorial-navy tracking-tight font-semibold leading-tight">
                {category.name}
              </h1>

              <p className="font-body-editorial-lead text-body-editorial-lead text-on-surface-variant max-w-2xl leading-relaxed">
                {category.description || 'In-depth field analysis, high-throughput training topologies, distributed systems orchestration, and production architectures at enterprise scale.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3 text-on-surface-variant font-label-md text-label-md">
                <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-lg border border-crisp/60">
                  <span className="material-symbols-outlined text-base text-primary">auto_stories</span>
                  <span className="text-on-surface font-body-ui-medium font-medium">{total} Articles Cataloged</span>
                </div>
                <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-lg border border-crisp/60">
                  <span className="material-symbols-outlined text-base text-secondary">update</span>
                  <span>Updated Recently</span>
                </div>
                <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-lg border border-crisp/60">
                  <span className="material-symbols-outlined text-base text-tertiary">verified_user</span>
                  <span>Peer-Reviewed Engineering</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-editorial-navy font-label-md text-label-md transition-colors shadow-sm font-medium border border-crisp"
              >
                <span className="material-symbols-outlined text-lg text-primary">rss_feed</span>
                <span>Subscribe via Feed (RSS)</span>
              </a>
              <button
                type="button"
                onClick={() => setFollowing(!following)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary font-label-md text-label-md transition-colors shadow-sm font-medium"
              >
                <span className="material-symbols-outlined text-lg">
                  {following ? 'notifications_active' : 'notifications'}
                </span>
                <span>{following ? 'Following Dossier' : `Follow ${category.name}`}</span>
              </button>
            </div>
          </div>
        </header>

        {/* 3. Subtopic Filters */}
        <section className="mb-12">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">
              Filter by Subtopic
            </span>
            <span className="font-code-inline text-code-inline text-on-surface-variant">
              Showing verified analyses ({posts.length})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {['All Topics', 'Large Language Models', 'Distributed Systems', 'Kernel Telemetry', 'MLOps'].map((topic, idx) => {
              const active = idx === 0;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSubtopicFilter(topic)}
                  className={`px-4 py-2 rounded-lg font-label-md text-label-md shadow-sm transition-all border ${
                    active
                      ? 'bg-editorial-navy text-on-primary border-editorial-navy font-medium'
                      : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container border-crisp'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Dual-Column Lead Section (Lead Story 7 cols + Vertical Secondary Stories 5 cols) */}
        {leadStory && (
          <section className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Lead Story (7 cols) */}
              <article className="lg:col-span-7 bg-surface-container-lowest rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-crisp/60">
                <div className="relative w-full aspect-video overflow-hidden bg-surface-container">
                  <Link to={`/article/${leadStory.slug}`}>
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src={leadStory.featuredImage}
                      alt={leadStory.title}
                    />
                  </Link>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded bg-editorial-navy/90 text-on-primary font-label-sm text-label-sm tracking-wider uppercase backdrop-blur-md font-medium">
                    Lead Enterprise Investigation
                  </span>
                </div>

                <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                        {category.name}
                      </span>
                      <span className="text-outline font-label-sm text-label-sm">•</span>
                      <span className="font-code-inline text-code-inline text-on-surface-variant">
                        SYS-ARC-2026
                      </span>
                    </div>

                    <Link to={`/article/${leadStory.slug}`}>
                      <h2 className="font-headline-lg text-headline-lg text-editorial-navy group-hover:text-primary transition-colors cursor-pointer leading-snug font-semibold">
                        {leadStory.title}
                      </h2>
                    </Link>

                    <p className="font-body-editorial text-body-editorial text-on-surface-variant leading-relaxed">
                      {leadStory.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 bg-cms-surface-subtle -mx-8 -mb-8 px-8 py-5 flex items-center justify-between mt-auto border-t border-crisp/60">
                    <div className="flex items-center gap-3">
                      <img
                        className="w-10 h-10 rounded-full object-cover shadow-sm border border-crisp"
                        src={leadStory.author?.avatar}
                        alt={leadStory.author?.name}
                      />
                      <div>
                        <h4 className="font-body-ui-medium text-body-ui-medium text-on-surface font-semibold">
                          {leadStory.author?.name}
                        </h4>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          {leadStory.author?.role}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-label-md text-label-md text-on-surface font-medium">{leadStory.readingTime}</div>
                      <div className="font-label-sm text-label-sm text-outline">Verified Audit</div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Right Vertical Secondary Feed (5 cols) */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex items-center justify-between pb-2 border-b border-crisp/60">
                  <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
                    Deep-Dive Briefings
                  </h3>
                </div>

                {secondaryStories.map((story) => (
                  <article
                    key={story._id}
                    className="p-5 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all group flex gap-4 items-start border border-crisp/60"
                  >
                    <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-surface-container">
                      <Link to={`/article/${story.slug}`}>
                        <img
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          src={story.featuredImage}
                          alt={story.title}
                        />
                      </Link>
                    </div>
                    <div className="space-y-1.5 flex-grow min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-secondary font-label-sm text-label-sm uppercase tracking-wide font-semibold">
                          {category.name}
                        </span>
                        <span className="text-outline text-xs">•</span>
                        <span className="font-label-sm text-label-sm text-outline">{story.readingTime}</span>
                      </div>
                      <Link to={`/article/${story.slug}`}>
                        <h4 className="font-headline-sm text-headline-sm text-editorial-navy group-hover:text-primary transition-colors line-clamp-2 cursor-pointer font-semibold leading-snug">
                          {story.title}
                        </h4>
                      </Link>
                      <p className="font-label-sm text-label-sm text-on-surface-variant truncate">
                        By {story.author?.name}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

            </div>
          </section>
        )}

        {/* 5. Additional Articles Grid */}
        {remainingStories.length > 0 && (
          <section className="pt-6 border-t border-crisp/60">
            <h3 className="font-headline-md text-headline-md text-editorial-navy mb-8 font-semibold">
              Additional Technical Dossiers in {category.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {remainingStories.map((post) => (
                <ArticleCard key={post._id} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
