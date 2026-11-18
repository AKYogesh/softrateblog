import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';

export default function AdminNewsDiscoveryPage() {
  const [items, setItems] = useState([]);
  const [counts, setCounts] = useState({ inbox: 0, saved: 0, rejected: 0, converted: 0 });
  const [sources, setSources] = useState([]);
  const [statusFilter, setStatusFilter] = useState('inbox');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);
  const [message, setMessage] = useState('');
  const [lastRefreshed, setLastRefreshed] = useState(new Date().toLocaleTimeString());

  const navigate = useNavigate();

  const fetchNews = async () => {
    setLoading(true);
    try {
      const res = await api.getNews({ status: statusFilter, search, limit: 30 });
      if (res.success) {
        setItems(res.data);
        if (res.counts) setCounts(res.counts);
        if (res.sources) setSources(res.sources);
      }
    } catch (err) {
      console.error('Error fetching news:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [statusFilter]);

  const handleRefreshNews = async () => {
    setRefreshing(true);
    try {
      const res = await api.refreshNews();
      if (res.success) {
        setMessage(`Refreshed feeds! Found ${res.newAdded} new articles (${res.duplicates} duplicates skipped).`);
        setLastRefreshed(new Date().toLocaleTimeString());
        fetchNews();
        setTimeout(() => setMessage(''), 5000);
      }
    } catch (err) {
      alert(`News refresh error: ${err.message}`);
    } finally {
      setRefreshing(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await api.updateNewsStatus(id, newStatus);
      if (res.success) {
        setItems(prev => prev.filter(i => i._id !== id));
        setCounts(prev => ({
          ...prev,
          [statusFilter]: Math.max(0, prev[statusFilter] - 1),
          [newStatus]: (prev[newStatus] || 0) + 1
        }));
      }
    } catch (err) {
      alert(`Error updating news status: ${err.message}`);
    }
  };

  const handleConvert = async (item) => {
    if (!window.confirm(`Convert "${item.title}" into an editorial draft article?`)) return;
    try {
      const res = await api.convertNewsToDraft(item._id);
      if (res.success && res.postId) {
        navigate(`/admin/posts/${res.postId}/edit`);
      }
    } catch (err) {
      alert(`Error converting news item: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-crisp">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-status-success animate-pulse"></span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
              Real-time Ingestion Engine
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-editorial-navy font-semibold">
            Internet Technology News Discovery
          </h1>
          <p className="font-body-ui text-body-ui text-on-surface-variant text-sm">
            Live RSS & API crawler monitoring Google News, AWS, GitHub, and Microsoft engineering feeds.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs text-outline hidden md:inline">Last Checked: {lastRefreshed}</span>
          <button
            type="button"
            disabled={refreshing}
            onClick={handleRefreshNews}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary text-sm font-medium transition-colors shadow-sm disabled:opacity-50"
          >
            <span className={`material-symbols-outlined text-base ${refreshing ? 'animate-spin' : ''}`}>
              refresh
            </span>
            <span>{refreshing ? 'Polling Feeds...' : 'Refresh News Feeds'}</span>
          </button>
        </div>
      </div>

      {/* Status Feedback Message */}
      {message && (
        <div className="p-3.5 rounded-lg bg-status-success/10 border border-status-success/30 text-status-success font-label-md text-label-md flex items-center justify-between animate-fadeIn">
          <span>✓ {message}</span>
          <button onClick={() => setMessage('')} className="text-status-success font-bold text-xs">✕</button>
        </div>
      )}

      {/* Configured Source Feeds Strip */}
      <div className="p-4 rounded-xl bg-surface-container-low border border-crisp flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-lg">rss_feed</span>
          <span className="text-xs font-semibold uppercase text-editorial-navy">Configured Sources:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(sources.length > 0 ? sources : [
            { name: 'Google News — Technology' },
            { name: 'AWS Architecture & Updates' },
            { name: 'GitHub Engineering Blog' },
            { name: 'Microsoft Dev Blog' }
          ]).map((s, i) => (
            <span key={i} className="px-2.5 py-1 rounded bg-surface-container-lowest text-xs font-medium text-on-surface border border-crisp">
              {s.name}
            </span>
          ))}
        </div>
      </div>

      {/* Status Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-container-lowest p-4 rounded-xl border border-crisp shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {[
            { id: 'inbox', label: 'Unreviewed Inbox', count: counts.inbox },
            { id: 'saved', label: 'Saved for Later', count: counts.saved },
            { id: 'rejected', label: 'Rejected', count: counts.rejected },
            { id: 'converted', label: 'Converted to Articles', count: counts.converted }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg font-label-md text-label-md font-medium transition-colors flex items-center gap-2 shrink-0 ${
                statusFilter === tab.id
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                statusFilter === tab.id ? 'bg-white/20 text-white' : 'bg-surface-container text-outline'
              }`}>
                {tab.count || 0}
              </span>
            </button>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); fetchNews(); }} className="w-full sm:w-64">
          <input
            type="text"
            placeholder="Search discovered items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-surface-container-low px-3 py-1.5 rounded-lg text-sm border border-crisp focus:outline-none"
          />
        </form>
      </div>

      {/* News Items Grid */}
      {loading ? (
        <div className="py-20 flex justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center bg-surface-container-lowest rounded-xl border border-crisp">
          <span className="material-symbols-outlined text-4xl text-outline mb-2">inbox</span>
          <h3 className="font-headline-sm text-headline-sm text-editorial-navy mb-1 font-semibold">No Items in {statusFilter}</h3>
          <p className="font-body-ui text-body-ui text-on-surface-variant text-sm mb-4">
            Click "Refresh News Feeds" above to ingest fresh dispatches from Google News and engineering blogs.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="p-5 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Image if available */}
                {item.imageUrl && (
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-surface-container mb-3 border border-crisp/60">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-label-sm text-[11px] font-semibold uppercase tracking-wider truncate">
                    {item.source}
                  </span>
                  <span className="text-[11px] text-outline shrink-0">
                    {new Date(item.publishedAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold line-clamp-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                  {item.description || 'No summary available from feed provider.'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-4 border-t border-crisp space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    Preview
                  </button>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-outline hover:text-on-surface font-medium inline-flex items-center gap-1"
                  >
                    <span>Canonical Source</span>
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  {statusFilter === 'inbox' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(item._id, 'saved')}
                        className="flex-1 py-1.5 px-2 rounded bg-surface-container text-editorial-navy hover:bg-surface-container-high text-xs font-medium transition-colors"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(item._id, 'rejected')}
                        className="py-1.5 px-2 rounded text-outline hover:text-status-danger text-xs font-medium transition-colors"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {statusFilter === 'saved' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(item._id, 'inbox')}
                      className="py-1.5 px-2 rounded bg-surface-container text-xs font-medium text-editorial-navy"
                    >
                      Move to Inbox
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleConvert(item)}
                    className="flex-1 py-1.5 px-3 rounded bg-primary hover:bg-editorial-navy text-on-primary text-xs font-medium transition-colors shadow-sm inline-flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">edit_document</span>
                    <span>Draft Article</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-editorial-navy/60 backdrop-blur-sm" onClick={() => setPreviewItem(null)}></div>
          <div className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl p-6 sm:p-8 z-10 border border-crisp max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-crisp">
              <span className="px-2.5 py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm uppercase font-semibold">
                {previewItem.source}
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="text-outline hover:text-on-surface p-1 rounded"
              >
                ✕
              </button>
            </div>

            <h2 className="font-headline-md text-headline-md text-editorial-navy font-semibold">
              {previewItem.title}
            </h2>

            <p className="text-xs text-outline">
              Published: {new Date(previewItem.publishedAt).toLocaleString()}
            </p>

            {previewItem.imageUrl && (
              <img src={previewItem.imageUrl} alt={previewItem.title} className="w-full rounded-xl aspect-video object-cover border border-crisp" />
            )}

            <div className="p-4 rounded-xl bg-surface-container-low text-body-ui text-sm leading-relaxed">
              {previewItem.description || 'Full summary available at canonical source link below.'}
            </div>

            <div className="pt-4 border-t border-crisp flex flex-wrap items-center justify-between gap-3">
              <a
                href={previewItem.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline"
              >
                <span>Read Original at {previewItem.source}</span>
                <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="px-4 py-2 rounded-lg text-sm text-on-surface-variant hover:bg-surface-container"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const itm = previewItem;
                    setPreviewItem(null);
                    handleConvert(itm);
                  }}
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-medium hover:bg-editorial-navy shadow-sm"
                >
                  Convert to Editorial Draft
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
