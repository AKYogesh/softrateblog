import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../../services/api';
import ArticleCard from '../../components/public/ArticleCard';

export default function BlogListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [leadFeaturedPost, setLeadFeaturedPost] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const currentCategory = searchParams.get('category') || 'all';
  const currentSort = searchParams.get('sort') || 'newest';
  const currentSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(currentSearch);

  useEffect(() => {
    const fetchArchive = async () => {
      setLoading(true);
      try {
        const [postsRes, catRes, featRes] = await Promise.all([
          api.getPosts({
            category: currentCategory,
            sort: currentSort,
            search: currentSearch,
            page,
            limit: 9
          }),
          api.getCategories(),
          api.getFeaturedPost()
        ]);

        if (postsRes.success) {
          setPosts(postsRes.data);
          setTotal(postsRes.total);
          setTotalPages(postsRes.pages || 1);
        }
        if (catRes.success) {
          setCategories(catRes.data);
        }
        if (featRes.success) {
          setLeadFeaturedPost(featRes.data);
        }
      } catch (err) {
        console.error('Error fetching blog archive:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArchive();
  }, [currentCategory, currentSort, currentSearch, page]);

  const handleCategoryChange = (slug) => {
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      p.set('category', slug);
      p.delete('page');
      return p;
    });
    setPage(1);
  };

  const handleSortChange = (e) => {
    const val = e.target.value;
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      p.set('sort', val);
      p.delete('page');
      return p;
    });
    setPage(1);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      if (searchInput.trim()) {
        p.set('search', searchInput.trim());
      } else {
        p.delete('search');
      }
      p.delete('page');
      return p;
    });
    setPage(1);
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      p.delete('search');
      p.delete('page');
      return p;
    });
    setPage(1);
  };

  return (
    <div className="w-full">
      {/* Top Editorial Header & Discovery Bar */}
      <section className="w-full bg-surface-container-lowest shadow-sm py-12 px-6 lg:px-12 border-b border-crisp/60">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          
          {/* Overline & Manifesto */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                  Archive & Repository
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-editorial-navy tracking-tight font-semibold">
                The Archive of Technical Intelligence
              </h1>
              <p className="font-body-editorial text-body-editorial text-on-surface-variant max-w-2xl leading-relaxed">
                In-depth architectural post-mortems, distributed systems patterns, and enterprise AI blueprints vetted by engineers and engineering leadership.
              </p>
            </div>

            {/* Archive Quick Metric Badge */}
            <div className="flex items-center gap-6 bg-surface-container-low px-5 py-3 rounded-xl shrink-0 border border-crisp">
              <div>
                <p className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-medium">Catalogued</p>
                <p className="font-headline-sm text-headline-sm text-editorial-navy font-bold">{total} Papers</p>
              </div>
              <div className="w-px h-8 bg-surface-variant"></div>
              <div>
                <p className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-medium">Updated</p>
                <p className="font-label-md text-label-md text-primary font-medium">Daily 06:00 UTC</p>
              </div>
            </div>
          </div>

          {/* Real-time Filter & Search Ribbon */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4 border-t border-crisp/40">
            {/* Search Field */}
            <form onSubmit={handleSearchSubmit} className="relative w-full lg:w-96">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none">
                search
              </span>
              <input
                className="w-full bg-surface-container-low pl-10 pr-9 py-2.5 rounded-xl font-body-ui text-body-ui text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:shadow-md border border-crisp transition-all"
                placeholder="Search keywords, authors, systems..."
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </form>

            {/* Sort Select & RSS Feed */}
            <div className="flex items-center gap-3 self-end lg:self-auto shrink-0">
              <span className="font-label-md text-label-md text-on-surface-variant hidden sm:inline">Sort:</span>
              <div className="relative inline-block">
                <select
                  value={currentSort}
                  onChange={handleSortChange}
                  className="appearance-none bg-surface-container-low text-editorial-navy font-body-ui-medium text-body-ui pl-3.5 pr-8 py-2.5 rounded-xl cursor-pointer focus:outline-none focus:bg-surface-container-lowest focus:shadow-sm border border-crisp transition-colors"
                >
                  <option value="newest">Newest First</option>
                  <option value="popular">Most Read</option>
                  <option value="trending">Trending (7 Days)</option>
                  <option value="citations">Most Cited</option>
                </select>
                <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-outline text-base pointer-events-none">
                  expand_more
                </span>
              </div>

              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-secondary font-label-md text-label-md transition-colors border border-crisp"
                title="Subscribe via XML Feed"
              >
                <span className="material-symbols-outlined text-base">rss_feed</span>
                <span className="hidden md:inline font-medium">XML Feed</span>
              </a>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" id="categories">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-1.5 rounded-full font-label-md text-label-md transition-all shrink-0 font-medium ${
                currentCategory === 'all'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              All Dispatches
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id || cat.slug}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`px-4 py-1.5 rounded-full font-label-md text-label-md transition-all shrink-0 font-medium ${
                  currentCategory === cat.slug
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Featured Lead Highlight Banner (if no active search/category filter) */}
      {currentCategory === 'all' && !currentSearch && page === 1 && leadFeaturedPost && (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-10 pb-6">
          <article className="relative w-full rounded-2xl bg-surface-container-lowest shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-crisp/60">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[440px]">
              
              {/* Left Visual Side */}
              <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-full overflow-hidden bg-editorial-navy">
                <img
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                  src={leadFeaturedPost.featuredImage}
                  alt={leadFeaturedPost.title}
                />
                <div className="absolute top-4 left-4 bg-editorial-navy/85 backdrop-blur-md px-3.5 py-1.5 rounded-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-status-success animate-pulse"></span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-surface-container-lowest font-medium">
                    Executive Feature
                  </span>
                </div>
              </div>

              {/* Right Content Narrative */}
              <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between bg-surface-container-lowest">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wide font-semibold">
                      {leadFeaturedPost.category?.name || 'Distributed Systems'}
                    </span>
                    <span className="font-label-sm text-label-sm text-outline font-mono">
                      {leadFeaturedPost.readingTime || '14 MIN READ'}
                    </span>
                  </div>

                  <Link to={`/article/${leadFeaturedPost.slug}`}>
                    <h2 className="font-headline-lg text-headline-lg text-editorial-navy hover:text-primary transition-colors cursor-pointer leading-snug font-semibold">
                      {leadFeaturedPost.title}
                    </h2>
                  </Link>

                  <p className="font-body-editorial text-body-editorial text-on-surface-variant line-clamp-3 leading-relaxed">
                    {leadFeaturedPost.excerpt}
                  </p>
                </div>

                <div className="pt-8 flex items-center justify-between border-t border-crisp/40">
                  <div className="flex items-center gap-3">
                    <img
                      className="w-11 h-11 rounded-full object-cover shadow-sm border border-crisp"
                      src={leadFeaturedPost.author?.avatar}
                      alt={leadFeaturedPost.author?.name}
                    />
                    <div>
                      <p className="font-body-ui-medium text-body-ui-medium text-on-surface font-semibold">
                        {leadFeaturedPost.author?.name}
                      </p>
                      <p className="font-label-sm text-label-sm text-outline">
                        {leadFeaturedPost.author?.role || 'Staff Infrastructure Fellow'}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/article/${leadFeaturedPost.slug}`}
                    className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary flex items-center justify-center transition-colors shadow-sm"
                    title="Read full article"
                  >
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </div>

            </div>
          </article>
        </section>
      )}

      {/* Main Archive Content Body */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 w-full py-10">
        <div className="flex flex-col gap-8">
          
          {/* Result Count Indicator */}
          <div className="flex items-center justify-between pb-2 border-b border-crisp/60">
            <p className="font-label-md text-label-md text-outline">
              Showing <span className="font-body-ui-medium text-on-surface font-semibold">{posts.length}</span> of {total} verified technical publications
            </p>
            <span className="font-label-sm text-label-sm text-secondary flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-sm">verified</span> Peer-Reviewed Archive
            </span>
          </div>

          {/* Grid Loading or Empty or Content */}
          {loading ? (
            <div className="py-20 flex justify-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : posts.length === 0 ? (
            <div className="p-12 text-center bg-surface-container-lowest rounded-xl border border-crisp">
              <span className="material-symbols-outlined text-4xl text-outline mb-3">search_off</span>
              <h3 className="font-headline-sm text-headline-sm text-editorial-navy mb-2 font-semibold">No Articles Found</h3>
              <p className="font-body-ui text-body-ui text-on-surface-variant max-w-md mx-auto mb-6">
                No published papers matched your filter criteria. Try clearing your search term or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setSearchParams({});
                }}
                className="px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <ArticleCard key={post._id} post={post} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pt-8 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container disabled:opacity-40 text-editorial-navy"
                title="Previous page"
              >
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setPage(pNum)}
                  className={`w-9 h-9 rounded-lg font-label-md text-label-md transition-all font-medium ${
                    page === pNum
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container-low hover:bg-surface-container text-editorial-navy'
                  }`}
                >
                  {pNum}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container disabled:opacity-40 text-editorial-navy"
                title="Next page"
              >
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
