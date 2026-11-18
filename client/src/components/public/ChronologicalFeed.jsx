import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ChronologicalFeed({ posts = [], onLoadMore, hasMore, loading }) {
  const [viewMode, setViewMode] = useState('detailed'); // 'detailed' or 'compact'
  const [bookmarkedIds, setBookmarkedIds] = useState({});

  const toggleBookmark = (id) => {
    setBookmarkedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recently';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-crisp/60">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">
            Chronological Feed
          </span>
          <h3 className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-semibold">
            Latest Deep Dives
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-label-md text-label-md text-on-surface-variant">View:</span>
          <button
            type="button"
            onClick={() => setViewMode('detailed')}
            className={`px-2.5 py-1 rounded font-label-md text-label-md transition-colors ${
              viewMode === 'detailed'
                ? 'bg-surface-container text-primary font-medium'
                : 'hover:bg-surface-container text-on-surface-variant'
            }`}
          >
            Detailed
          </button>
          <button
            type="button"
            onClick={() => setViewMode('compact')}
            className={`px-2.5 py-1 rounded font-label-md text-label-md transition-colors ${
              viewMode === 'compact'
                ? 'bg-surface-container text-primary font-medium'
                : 'hover:bg-surface-container text-on-surface-variant'
            }`}
          >
            Compact
          </button>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post) => {
          const author = post.author || {};
          const category = post.category || {};
          const isBookmarked = !!bookmarkedIds[post._id];

          if (viewMode === 'compact') {
            return (
              <article
                key={post._id}
                className="p-4 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex items-center justify-between gap-4 group border border-crisp/60"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-label-sm font-label-sm text-on-surface-variant mb-1">
                    <span className="text-primary font-medium">{category.name || 'Architecture'}</span>
                    <span>•</span>
                    <span>{formatDate(post.publishedAt)}</span>
                    <span>•</span>
                    <span>{post.readingTime || '5 min read'}</span>
                  </div>
                  <Link to={`/article/${post.slug}`}>
                    <h4 className="font-headline-sm text-headline-sm text-editorial-navy group-hover:text-primary transition-colors truncate">
                      {post.title}
                    </h4>
                  </Link>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-label-md text-label-md text-on-surface-variant hidden md:inline">
                    {author.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(post._id)}
                    className="text-outline hover:text-primary transition-colors"
                  >
                    <span className={`material-symbols-outlined text-lg ${isBookmarked ? 'text-primary' : ''}`}>
                      {isBookmarked ? 'bookmark' : 'bookmark_border'}
                    </span>
                  </button>
                </div>
              </article>
            );
          }

          // Detailed view matching Stitch
          return (
            <article
              key={post._id}
              className="p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 items-start group border border-crisp/60"
            >
              <div className="sm:w-52 h-40 shrink-0 w-full rounded-lg overflow-hidden relative bg-surface-container">
                <Link to={`/article/${post.slug}`}>
                  <img
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src={post.featuredImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEo7aqfu3oLTun435Hitg6IB8EV4IG6YpXl7LRiph40CZDC7g5-uJiL1SUIkh8mw3__w6bz6eQYY2-A_rKbSpvbZaUFeKjDiPEWA-1AN5Pui7W7YRtu1e3M_qHeXubPLI5rV552Ol70g8PiM8BEeX9bHjHnvKqUs1_-8FTok3wN3EDgR09-mrpej2MqgK5odJO7krpU6sbI9se1Eqp7ME2I4Tu81fYGmj5emh0oio'}
                    alt={post.title}
                    loading="lazy"
                  />
                </Link>
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-surface/90 text-editorial-navy font-label-sm text-label-sm font-medium">
                  {category.name || 'Hardware'}
                </span>
              </div>

              <div className="flex flex-col justify-between flex-1 h-full min-w-0">
                <div>
                  <div className="flex items-center gap-3 font-label-md text-label-md text-on-surface-variant mb-2">
                    <span className="truncate max-w-[150px]">{author.company || 'TechPulse Systems Group'}</span>
                    <span>•</span>
                    <span>{formatDate(post.publishedAt)}</span>
                    <span>•</span>
                    <span>{post.readingTime || '7 min read'}</span>
                  </div>
                  <Link to={`/article/${post.slug}`}>
                    <h4 className="font-headline-md text-headline-md text-editorial-navy group-hover:text-primary transition-colors mb-2 line-clamp-2 leading-snug">
                      {post.title}
                    </h4>
                  </Link>
                  <p className="font-body-ui text-body-ui text-on-surface-variant line-clamp-2 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-crisp/40">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full overflow-hidden bg-surface-container shrink-0">
                      <img
                        className="w-full h-full object-cover"
                        src={author.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF3Yt7g36QeMWNm6_NW2s8n16owSjtfEamSWpARpsY3uOFbJk9YUADDaMOnrtPHKw_NCKsph9ggxHG0sVk8hPjvlCVIE5A3BuGIVBI1rmHCsCu0DfNKAlBNQyiEqE8ribE3j37tFKcHTAvtNGoO22oGbPj72JzTfNhdcoxBc389MvI7rEJw0en3FV_77Zje_kaLVfSX-wD2INkVLI03-fwze5o_dVsUmQ94XvwPm8'}
                        alt={author.name}
                        loading="lazy"
                      />
                    </div>
                    <span className="font-label-md text-label-md text-editorial-navy font-medium truncate">
                      {author.name || 'Julian Croft, Ph.D.'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(post._id)}
                    className="text-outline hover:text-primary transition-colors p-1"
                    title={isBookmarked ? "Bookmarked" : "Bookmark"}
                  >
                    <span className={`material-symbols-outlined text-lg ${isBookmarked ? 'text-primary' : ''}`}>
                      {isBookmarked ? 'bookmark' : 'bookmark_border'}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pagination / Load More Button */}
      {hasMore && (
        <div className="pt-4 flex justify-center">
          <button
            type="button"
            onClick={onLoadMore}
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-editorial-navy font-body-ui-medium text-body-ui-medium transition-colors border border-crisp disabled:opacity-50"
          >
            {loading ? (
              <span>Loading more articles...</span>
            ) : (
              <>
                <span>Load More Technical Inquiries</span>
                <span className="material-symbols-outlined text-base">expand_more</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
