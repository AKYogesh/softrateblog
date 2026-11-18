import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ArticleCard({ post }) {
  const [bookmarked, setBookmarked] = useState(false);

  if (!post) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recently';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const authorName = post.author?.name || 'TechPulse Fellow';
  const authorAvatar = post.author?.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsHrYmhVVEd4nS4yGpD_02_G3H-1_Tcxtb0ywCZNSv7yzcMnVAHvel-cxgtBWwmHXk3C1HjHcd08d4aLTZA5QPvaHxAUcExXo3F-QXuAGa38M4P0EjGWYEY_I43SPARDZCyz7m7XRJr2lakFYjXcY413na0mNAQtv3hFW0_EOzymEqCxaqLXpGoUi2BLCaJjA67y0Ane7_xOrvC06oFyOrAhZh-26yFzwJX-jTjYQ';
  const categoryName = post.category?.name || 'Systems Architecture';
  const categorySlug = post.category?.slug || 'ai-systems';

  return (
    <article className="group flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-crisp/60">
      
      {/* 16:9 Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-surface-container">
        <Link to={`/article/${post.slug}`}>
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={post.featuredImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuC11SmsyU-ghMdCt1UiKnkiQDiBpkKcqig5IZJYvqD_i2TTRTc5ksuMAHSsIbgiSIYSnHeVGruQQoWJQA6Bj7Yxq-caK49DosETFARYgNdNvjuOzzdFdRzwvz584zjFfmwtQFqpyJZm_LBPKwshkQYh32YlRHui8Q1enYGUpBQf2PIzQqAAbO8jUc76pnGc1hyk-0fl4U9ehxQ2-k3_lpIsE_bK2rwPhYW9v9x17Ho'}
            alt={post.title}
            loading="lazy"
          />
        </Link>
        <Link
          to={`/category/${categorySlug}`}
          className="absolute top-4 left-4 px-2.5 py-1 rounded bg-surface/90 backdrop-blur-sm text-editorial-navy font-label-sm text-label-sm uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-colors"
        >
          {categoryName}
        </Link>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant mb-2.5">
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span>{post.readingTime || '5 min read'}</span>
          </div>

          <Link to={`/article/${post.slug}`}>
            <h3 className="font-headline-md text-headline-md text-editorial-navy group-hover:text-primary transition-colors mb-3 line-clamp-2 leading-snug">
              {post.title}
            </h3>
          </Link>

          <p className="font-body-ui text-body-ui text-on-surface-variant line-clamp-3 mb-6 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Footer: Author & Action */}
        <div className="flex items-center justify-between pt-4 border-t border-crisp/60">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-surface-container shrink-0">
              <img
                className="w-full h-full object-cover"
                src={authorAvatar}
                alt={authorName}
                loading="lazy"
              />
            </div>
            <span className="font-label-md text-label-md text-editorial-navy font-medium truncate max-w-[130px]">
              {authorName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBookmarked(!bookmarked)}
              className="text-outline hover:text-primary p-1 transition-colors"
              title={bookmarked ? "Bookmarked" : "Bookmark article"}
            >
              <span className={`material-symbols-outlined text-lg ${bookmarked ? 'text-primary' : ''}`}>
                {bookmarked ? 'bookmark' : 'bookmark_border'}
              </span>
            </button>
            <Link
              to={`/article/${post.slug}`}
              className="material-symbols-outlined text-outline group-hover:text-primary group-hover:translate-x-1 transition-all text-lg"
              title="Read full article"
            >
              arrow_forward
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
