import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../../services/api';

export default function AdminPostsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [actionMessage, setActionMessage] = useState('');

  const currentStatus = searchParams.get('status') || 'all';
  const currentCategory = searchParams.get('category') || 'all';
  const currentSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(currentSearch);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const [postsRes, catRes] = await Promise.all([
          api.getAdminPosts({
            status: currentStatus,
            category: currentCategory,
            search: currentSearch,
            page,
            limit: 15
          }),
          api.getCategories()
        ]);

        if (postsRes.success) {
          setPosts(postsRes.data);
          setTotal(postsRes.total);
          setTotalPages(postsRes.pages || 1);
        }
        if (catRes.success) {
          setCategories(catRes.data);
        }
      } catch (err) {
        console.error('Error fetching admin posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [currentStatus, currentCategory, currentSearch, page]);

  const handleStatusFilter = (status) => {
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      p.set('status', status);
      p.delete('page');
      return p;
    });
    setPage(1);
  };

  const handleCategoryFilter = (catId) => {
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      p.set('category', catId);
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

  const handleTogglePublish = async (id, currentTitle) => {
    try {
      const res = await api.togglePublishPost(id);
      if (res.success) {
        setPosts(prev => prev.map(p => p._id === id ? { ...p, status: res.status } : p));
        setActionMessage(`Status updated for "${currentTitle}" to ${res.status}.`);
        setTimeout(() => setActionMessage(''), 4000);
      }
    } catch (err) {
      alert(`Error toggling publication: ${err.message}`);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      return;
    }
    try {
      const res = await api.deletePost(id);
      if (res.success) {
        setPosts(prev => prev.filter(p => p._id !== id));
        setTotal(t => Math.max(0, t - 1));
        setActionMessage(`Article "${title}" deleted.`);
        setTimeout(() => setActionMessage(''), 4000);
      }
    } catch (err) {
      alert(`Error deleting article: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-editorial-navy font-semibold">
            Article Management
          </h1>
          <p className="font-body-ui text-body-ui text-on-surface-variant text-sm">
            Curate, edit, publish, schedule, and review corporate blog publications.
          </p>
        </div>

        <Link
          to="/admin/posts/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary text-sm font-medium transition-colors shadow-sm shrink-0"
        >
          <span className="material-symbols-outlined text-base">add</span>
          <span>Compose New Article</span>
        </Link>
      </div>

      {/* Action Notification Message */}
      {actionMessage && (
        <div className="p-3.5 rounded-lg bg-status-success/10 border border-status-success/30 text-status-success font-label-md text-label-md flex items-center justify-between animate-fadeIn">
          <span>✓ {actionMessage}</span>
          <button onClick={() => setActionMessage('')} className="text-status-success font-bold text-xs">✕</button>
        </div>
      )}

      {/* Filter Ribbon: Status Tabs & Search & Category */}
      <div className="bg-surface-container-lowest rounded-xl border border-crisp shadow-sm p-4 space-y-4">
        
        {/* Status Tabs */}
        <div className="flex items-center gap-2 border-b border-crisp pb-3 overflow-x-auto">
          {[
            { id: 'all', label: 'All Articles' },
            { id: 'published', label: 'Published' },
            { id: 'draft', label: 'Drafts' },
            { id: 'scheduled', label: 'Scheduled' }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg font-label-md text-label-md font-medium transition-colors ${
                currentStatus === tab.id
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-base pointer-events-none">
              search
            </span>
            <input
              type="text"
              placeholder="Filter by title or keyword..."
              className="w-full bg-surface-container-low pl-9 pr-3 py-2 rounded-lg text-sm text-on-surface placeholder:text-outline border border-crisp focus:outline-none focus:ring-1 focus:ring-primary"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <select
              value={currentCategory}
              onChange={(e) => handleCategoryFilter(e.target.value)}
              className="bg-surface-container-low text-editorial-navy text-sm px-3 py-2 rounded-lg border border-crisp focus:outline-none cursor-pointer w-full sm:w-auto"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

      </div>

      {/* Main Table */}
      <div className="bg-surface-container-lowest rounded-xl border border-crisp shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-outline mb-2">article</span>
            <h3 className="font-headline-sm text-headline-sm text-editorial-navy mb-1 font-semibold">No Articles Found</h3>
            <p className="font-body-ui text-body-ui text-on-surface-variant text-sm mb-4">
              No publications match the current filters.
            </p>
            <Link to="/admin/posts/new" className="px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-medium">
              Write New Article
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-cms-surface-subtle border-b border-crisp text-outline uppercase font-semibold text-xs">
                  <th className="py-3 px-4">Publication</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Author</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Views</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-crisp font-body-ui">
                {posts.map((post) => (
                  <tr key={post._id} className="hover:bg-surface-container-low transition-colors">
                    
                    {/* Title & Date */}
                    <td className="py-3 px-4 max-w-sm">
                      <Link to={`/admin/posts/${post._id}/edit`} className="font-medium text-editorial-navy hover:text-primary line-clamp-1 block">
                        {post.title}
                      </Link>
                      <span className="text-[11px] text-outline">
                        {new Date(post.publishedAt || post.createdAt).toLocaleDateString()} • {post.readingTime || '5 min read'}
                        {post.isFeatured && <span className="ml-2 text-primary font-semibold">★ Featured</span>}
                      </span>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface text-xs font-medium">
                        {post.category?.name || 'Uncategorized'}
                      </span>
                    </td>

                    {/* Author */}
                    <td className="py-3 px-4 text-on-surface-variant text-xs">
                      {post.author?.name || 'Staff Fellow'}
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                        post.status === 'published'
                          ? 'bg-status-success/15 text-status-success'
                          : post.status === 'scheduled'
                          ? 'bg-secondary-container/50 text-on-secondary-container'
                          : 'bg-surface-container text-outline'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          post.status === 'published' ? 'bg-status-success' : post.status === 'scheduled' ? 'bg-secondary' : 'bg-outline'
                        }`}></span>
                        {post.status}
                      </span>
                    </td>

                    {/* Views */}
                    <td className="py-3 px-4 text-xs text-on-surface-variant font-mono">
                      {(post.views || 0).toLocaleString()}
                    </td>

                    {/* Quick Actions */}
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(post._id, post.title)}
                        className="text-xs px-2 py-1 rounded bg-surface-container-high hover:bg-surface-variant text-editorial-navy font-medium transition-colors"
                        title={post.status === 'published' ? 'Unpublish to draft' : 'Publish live immediately'}
                      >
                        {post.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>

                      <Link
                        to={`/admin/posts/${post._id}/edit`}
                        className="text-xs px-2 py-1 rounded bg-primary/10 hover:bg-primary text-primary hover:text-white font-medium transition-colors"
                      >
                        Edit
                      </Link>

                      {post.status === 'published' && (
                        <Link
                          to={`/article/${post.slug}`}
                          target="_blank"
                          className="text-xs px-2 py-1 rounded bg-surface-container text-outline hover:text-on-surface font-medium transition-colors"
                        >
                          View
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDelete(post._id, post.title)}
                        className="text-xs px-2 py-1 rounded text-status-danger hover:bg-error-container/20 font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-crisp flex items-center justify-between text-xs text-outline">
            <span>Showing {posts.length} of {total} publications</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-2 py-1 rounded bg-surface-container-low hover:bg-surface-container disabled:opacity-40"
              >
                Previous
              </button>
              <span>Page {page} of {totalPages}</span>
              <button
                type="button"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-2 py-1 rounded bg-surface-container-low hover:bg-surface-container disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
