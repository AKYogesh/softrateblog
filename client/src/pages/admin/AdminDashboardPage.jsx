import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.getAdminStats();
        if (res.success) {
          setData(res);
        }
      } catch (err) {
        console.error('Error fetching admin dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const stats = data?.stats || {
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    scheduledPosts: 0,
    totalCategories: 0,
    totalAuthors: 0,
    unreviewedNews: 0,
    totalViews: 0
  };

  const recentPosts = data?.recentPosts || [];
  const recentActivity = data?.recentActivity || [];

  return (
    <div className="space-y-8">
      
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-crisp">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-editorial-navy font-semibold">
            Editorial Command Center
          </h1>
          <p className="font-body-ui text-body-ui text-on-surface-variant">
            Live database telemetry, publication pipelines, and tech news intelligence.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/news"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-variant text-editorial-navy text-sm font-medium transition-colors border border-crisp shadow-sm"
          >
            <span className="material-symbols-outlined text-lg text-secondary">radar</span>
            <span>External News ({stats.unreviewedNews})</span>
          </Link>
          <Link
            to="/admin/posts/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary text-sm font-medium transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span>Compose Article</span>
          </Link>
        </div>
      </div>

      {/* Database KPI Cards Grid (Requirement 12: Genuine database statistics) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Published */}
        <Link
          to="/admin/posts?status=published"
          className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm hover:shadow-md transition-all group block"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Published Papers</span>
            <span className="w-8 h-8 rounded-lg bg-status-success/10 text-status-success flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">verified</span>
            </span>
          </div>
          <p className="font-headline-lg text-headline-lg text-editorial-navy font-bold">{stats.publishedPosts}</p>
          <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">Live in public catalog</p>
        </Link>

        {/* Scheduled Articles */}
        <Link
          to="/admin/posts?status=scheduled"
          className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm hover:shadow-md transition-all group block"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Scheduled Queued</span>
            <span className="w-8 h-8 rounded-lg bg-secondary-container/40 text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">schedule</span>
            </span>
          </div>
          <p className="font-headline-lg text-headline-lg text-editorial-navy font-bold">{stats.scheduledPosts}</p>
          <p className="font-label-sm text-label-sm text-secondary mt-1">Auto-publishing cron active</p>
        </Link>

        {/* Drafts in Progress */}
        <Link
          to="/admin/posts?status=draft"
          className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm hover:shadow-md transition-all group block"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Drafts In Progress</span>
            <span className="w-8 h-8 rounded-lg bg-surface-container text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">draft</span>
            </span>
          </div>
          <p className="font-headline-lg text-headline-lg text-editorial-navy font-bold">{stats.draftPosts}</p>
          <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">Unpublished revisions</p>
        </Link>

        {/* Total Views */}
        <div className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Aggregated Reads</span>
            <span className="w-8 h-8 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">visibility</span>
            </span>
          </div>
          <p className="font-headline-lg text-headline-lg text-editorial-navy font-bold">{stats.totalViews.toLocaleString()}</p>
          <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">Across verified papers</p>
        </div>

      </div>

      {/* Secondary Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link to="/admin/categories" className="p-4 rounded-xl bg-surface-container-low border border-crisp hover:bg-surface-container transition-colors">
          <span className="text-xs text-outline font-semibold uppercase">Categories</span>
          <p className="text-xl font-bold text-editorial-navy">{stats.totalCategories}</p>
        </Link>
        <Link to="/admin/authors" className="p-4 rounded-xl bg-surface-container-low border border-crisp hover:bg-surface-container transition-colors">
          <span className="text-xs text-outline font-semibold uppercase">Authors</span>
          <p className="text-xl font-bold text-editorial-navy">{stats.totalAuthors}</p>
        </Link>
        <Link to="/admin/news" className="p-4 rounded-xl bg-surface-container-low border border-crisp hover:bg-surface-container transition-colors">
          <span className="text-xs text-outline font-semibold uppercase">Unreviewed News</span>
          <p className="text-xl font-bold text-secondary">{stats.unreviewedNews}</p>
        </Link>
        <Link to="/admin/posts" className="p-4 rounded-xl bg-surface-container-low border border-crisp hover:bg-surface-container transition-colors">
          <span className="text-xs text-outline font-semibold uppercase">Total Database Records</span>
          <p className="text-xl font-bold text-editorial-navy">{stats.totalPosts}</p>
        </Link>
      </div>

      {/* Split Section: Recent Articles & System Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Articles Table (8 Cols) */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl border border-crisp shadow-sm p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-crisp">
            <h2 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
              Recent Articles
            </h2>
            <Link to="/admin/posts" className="text-xs text-primary font-medium hover:underline">
              View All ({stats.totalPosts})
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-crisp text-outline uppercase font-semibold text-xs">
                  <th className="py-2.5 px-3">Title</th>
                  <th className="py-2.5 px-3">Author</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-crisp font-body-ui">
                {recentPosts.map((post) => (
                  <tr key={post._id} className="hover:bg-surface-container-low transition-colors">
                    <td className="py-3 px-3 max-w-xs">
                      <Link to={`/admin/posts/${post._id}/edit`} className="font-medium text-editorial-navy hover:text-primary line-clamp-1">
                        {post.title}
                      </Link>
                    </td>
                    <td className="py-3 px-3 text-on-surface-variant truncate max-w-[120px]">
                      {post.author?.name || 'Fellow'}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider ${
                        post.status === 'published'
                          ? 'bg-status-success/10 text-status-success'
                          : post.status === 'scheduled'
                          ? 'bg-secondary-container/40 text-on-secondary-container'
                          : 'bg-surface-container text-outline'
                      }`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Link
                        to={`/admin/posts/${post._id}/edit`}
                        className="text-primary hover:text-editorial-navy text-xs font-medium mr-3"
                      >
                        Edit
                      </Link>
                      {post.status === 'published' && (
                        <Link
                          to={`/article/${post.slug}`}
                          target="_blank"
                          className="text-outline hover:text-on-surface text-xs font-medium"
                        >
                          View
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Activity Log (4 Cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl border border-crisp shadow-sm p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-crisp">
            <h2 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">history</span>
              Audit Trail
            </h2>
          </div>

          <div className="space-y-4">
            {recentActivity.map((log) => (
              <div key={log._id} className="text-xs space-y-1 pb-3 border-b border-crisp/60 last:border-0">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-editorial-navy uppercase tracking-wider text-[10px] bg-surface-container px-1.5 py-0.5 rounded">
                    {log.action}
                  </span>
                  <span className="text-outline">
                    {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-on-surface font-medium line-clamp-1">{log.title}</p>
                {log.details && (
                  <p className="text-outline-variant line-clamp-1">{log.details}</p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
