import React, { useState } from 'react';

export default function SocialShareBar({ title, onToggleFontSize }) {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [largeFont, setLargeFont] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFontClick = () => {
    const nextState = !largeFont;
    setLargeFont(nextState);
    if (onToggleFontSize) onToggleFontSize(nextState);
  };

  const shareLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const shareX = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title || '')}&url=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  return (
    <aside className="hidden lg:block lg:col-span-1">
      <div className="sticky top-28 flex flex-col items-center gap-4 bg-surface-container-lowest p-3 rounded-xl shadow-sm border border-crisp/60">
        <button
          type="button"
          onClick={shareLinkedIn}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all"
          title="Share to LinkedIn"
          aria-label="Share on LinkedIn"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.84a1.66 1.66 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66c0-.92-.74-1.66-1.66-1.66Z"></path>
          </svg>
        </button>

        <button
          type="button"
          onClick={shareX}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all"
          title="Share to X"
          aria-label="Share on X"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
          </svg>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all"
          title="Copy Article URL"
          aria-label="Copy Article Link"
        >
          <span className={`material-symbols-outlined text-xl ${copied ? 'text-status-success' : ''}`}>
            {copied ? 'done' : 'link'}
          </span>
        </button>

        <div className="w-6 h-px bg-surface-container-high my-1"></div>

        <button
          type="button"
          onClick={() => setBookmarked(!bookmarked)}
          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
            bookmarked ? 'text-primary bg-surface-container' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
          }`}
          title="Save to Reading List"
          aria-label="Bookmark"
        >
          <span className="material-symbols-outlined text-xl">
            {bookmarked ? 'bookmark' : 'bookmark_border'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleFontClick}
          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
            largeFont ? 'text-primary bg-surface-container' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
          }`}
          title="Toggle Font Scale"
          aria-label="Adjust font size"
        >
          <span className="material-symbols-outlined text-xl">format_size</span>
        </button>
      </div>
    </aside>
  );
}
