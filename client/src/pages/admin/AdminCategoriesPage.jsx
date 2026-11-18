import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCat, setEditingCat] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({ name: '', slug: '', description: '', icon: 'auto_stories' });
  const [message, setMessage] = useState('');

  const fetchCats = async () => {
    try {
      const res = await api.getCategories();
      if (res.success) {
        setCategories(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCats();
  }, []);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.createCategory(formData);
      if (res.success) {
        setMessage('Category created successfully.');
        setFormData({ name: '', slug: '', description: '', icon: 'auto_stories' });
        setIsCreating(false);
        fetchCats();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      alert(`Error creating category: ${err.message}`);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.updateCategory(editingCat._id, formData);
      if (res.success) {
        setMessage('Category updated successfully.');
        setEditingCat(null);
        fetchCats();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      alert(`Error updating category: ${err.message}`);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      const res = await api.deleteCategory(id);
      if (res.success) {
        setMessage(`Category "${name}" removed.`);
        fetchCats();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const startEdit = (cat) => {
    setEditingCat(cat);
    setIsCreating(false);
    setFormData({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || '',
      icon: cat.icon || 'auto_stories'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-crisp">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-editorial-navy font-semibold">
            Category Taxonomy
          </h1>
          <p className="font-body-ui text-body-ui text-on-surface-variant text-sm">
            Organize tech editorial tracks and associated research domains.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsCreating(true);
            setEditingCat(null);
            setFormData({ name: '', slug: '', description: '', icon: 'psychology' });
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary text-sm font-medium transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-base">add</span>
          <span>New Category</span>
        </button>
      </div>

      {message && (
        <div className="p-3.5 rounded-lg bg-status-success/10 border border-status-success/30 text-status-success font-label-md text-label-md flex items-center justify-between">
          <span>✓ {message}</span>
          <button onClick={() => setMessage('')} className="text-status-success font-bold text-xs">✕</button>
        </div>
      )}

      {/* Create / Edit Form Modal or Panel */}
      {(isCreating || editingCat) && (
        <form onSubmit={editingCat ? handleUpdateSubmit : handleCreateSubmit} className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-md space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-crisp">
            <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
              {editingCat ? `Edit Category: ${editingCat.name}` : 'Create New Category'}
            </h3>
            <button
              type="button"
              onClick={() => { setIsCreating(false); setEditingCat(null); }}
              className="text-outline hover:text-on-surface"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Name *</label>
              <input
                type="text"
                required
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
                placeholder="e.g. Distributed Computing"
                value={formData.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData(prev => ({
                    ...prev,
                    name: val,
                    slug: prev.slug || val.toLowerCase().replace(/[\s\W-]+/g, '-')
                  }));
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Slug *</label>
              <input
                type="text"
                required
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm font-mono text-on-surface border border-crisp focus:outline-none"
                placeholder="e.g. distributed-computing"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Description</label>
            <textarea
              rows={2}
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
              placeholder="Domain scope and editorial briefing summary."
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => { setIsCreating(false); setEditingCat(null); }}
              className="px-4 py-2 rounded-lg text-sm text-on-surface-variant hover:bg-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-medium hover:bg-editorial-navy transition-colors"
            >
              {editingCat ? 'Save Changes' : 'Create Category'}
            </button>
          </div>
        </form>
      )}

      {/* Categories Table */}
      <div className="bg-surface-container-lowest rounded-xl border border-crisp shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-cms-surface-subtle border-b border-crisp text-outline uppercase font-semibold text-xs">
                <th className="py-3 px-4">Track</th>
                <th className="py-3 px-4">Slug</th>
                <th className="py-3 px-4">Articles</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-crisp font-body-ui">
              {categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-surface-container-low transition-colors">
                  <td className="py-3 px-4 font-medium text-editorial-navy flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-lg text-primary">{cat.icon || 'auto_stories'}</span>
                    <span>{cat.name}</span>
                  </td>
                  <td className="py-3 px-4 text-xs font-mono text-outline">
                    {cat.slug}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-surface-container text-xs font-semibold text-on-surface">
                      {cat.articleCount || 0} papers
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => startEdit(cat)}
                      className="text-xs px-2.5 py-1 rounded bg-primary/10 hover:bg-primary text-primary hover:text-white font-medium transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat._id, cat.name)}
                      className="text-xs px-2.5 py-1 rounded text-status-danger hover:bg-error-container/20 font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
