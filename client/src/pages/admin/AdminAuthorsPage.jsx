import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';

export default function AdminAuthorsPage() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingAuthor, setEditingAuthor] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: 'TechPulse Research',
    bio: '',
    avatar: '',
    email: '',
    website: ''
  });
  const [message, setMessage] = useState('');

  const fetchAuthors = async () => {
    try {
      const res = await api.getAuthors();
      if (res.success) {
        setAuthors(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.createAuthor(formData);
      if (res.success) {
        setMessage('Author profile created.');
        setIsCreating(false);
        fetchAuthors();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      alert(`Error creating author: ${err.message}`);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.updateAuthor(editingAuthor._id, formData);
      if (res.success) {
        setMessage('Author profile updated.');
        setEditingAuthor(null);
        fetchAuthors();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      alert(`Error updating author: ${err.message}`);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete author profile for "${name}"?`)) return;
    try {
      const res = await api.deleteAuthor(id);
      if (res.success) {
        setMessage(`Author "${name}" deleted.`);
        fetchAuthors();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const startEdit = (author) => {
    setEditingAuthor(author);
    setIsCreating(false);
    setFormData({
      name: author.name,
      role: author.role || '',
      company: author.company || 'TechPulse Research',
      bio: author.bio || '',
      avatar: author.avatar || '',
      email: author.email || '',
      website: author.website || ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-crisp">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-editorial-navy font-semibold">
            Contributing Fellows & Authors
          </h1>
          <p className="font-body-ui text-body-ui text-on-surface-variant text-sm">
            Manage engineering contributors, credentials, and published research paper attribution.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsCreating(true);
            setEditingAuthor(null);
            setFormData({
              name: '',
              role: 'Staff Systems Architect',
              company: 'TechPulse Research',
              bio: '',
              avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYE6Coi2qHlGUCesLBQusm7rs1N11EJjatNPgsIq-X8OQ7P_H2mdSbLixVzWnPdt2125qFBBnJlY3LsQ2GKFJ7PjGRk_NO_KymcBRTx-Mj_ZSdk8x_drU7ImWSbCmcrFErjlXgYivPbUIYyK7xJKdQzS-n8euVZOXpkNt6UicBe-xBbtyRzXYMvUf4CL7x-DEZ2AVsbrBWXxC1kZBLpi43fhEgLHIKRgIAwODNNys',
              email: '',
              website: ''
            });
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary text-sm font-medium transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-base">person_add</span>
          <span>Add Fellow Profile</span>
        </button>
      </div>

      {message && (
        <div className="p-3.5 rounded-lg bg-status-success/10 border border-status-success/30 text-status-success font-label-md text-label-md flex items-center justify-between">
          <span>✓ {message}</span>
          <button onClick={() => setMessage('')} className="text-status-success font-bold text-xs">✕</button>
        </div>
      )}

      {/* Form Panel */}
      {(isCreating || editingAuthor) && (
        <form onSubmit={editingAuthor ? handleUpdateSubmit : handleCreateSubmit} className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-md space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-crisp">
            <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
              {editingAuthor ? `Edit Profile: ${editingAuthor.name}` : 'New Author Fellow'}
            </h3>
            <button
              type="button"
              onClick={() => { setIsCreating(false); setEditingAuthor(null); }}
              className="text-outline hover:text-on-surface"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Full Name *</label>
              <input
                type="text"
                required
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
                placeholder="e.g. Dr. Elena Vance"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Professional Role *</label>
              <input
                type="text"
                required
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
                placeholder="e.g. VP Distributed Intelligence"
                value={formData.role}
                onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Company / Lab</label>
              <input
                type="text"
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
                placeholder="e.g. Quantix Labs"
                value={formData.company}
                onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Avatar Image URL</label>
              <input
                type="text"
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
                placeholder="https://..."
                value={formData.avatar}
                onChange={(e) => setFormData(prev => ({ ...prev, avatar: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">Biography</label>
            <textarea
              rows={2}
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
              placeholder="Research specialization, past executive roles, and engineering background."
              value={formData.bio}
              onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => { setIsCreating(false); setEditingAuthor(null); }}
              className="px-4 py-2 rounded-lg text-sm text-on-surface-variant hover:bg-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-medium hover:bg-editorial-navy transition-colors"
            >
              {editingAuthor ? 'Save Changes' : 'Create Fellow'}
            </button>
          </div>
        </form>
      )}

      {/* Authors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 flex justify-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          authors.map((author) => (
            <div key={author._id} className="p-6 rounded-xl bg-surface-container-lowest border border-crisp shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={author.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYE6Coi2qHlGUCesLBQusm7rs1N11EJjatNPgsIq-X8OQ7P_H2mdSbLixVzWnPdt2125qFBBnJlY3LsQ2GKFJ7PjGRk_NO_KymcBRTx-Mj_ZSdk8x_drU7ImWSbCmcrFErjlXgYivPbUIYyK7xJKdQzS-n8euVZOXpkNt6UicBe-xBbtyRzXYMvUf4CL7x-DEZ2AVsbrBWXxC1kZBLpi43fhEgLHIKRgIAwODNNys'}
                    alt={author.name}
                    className="w-14 h-14 rounded-full object-cover border border-crisp shadow-sm"
                  />
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">{author.name}</h3>
                    <p className="text-xs text-primary font-medium">{author.role}</p>
                    <p className="text-xs text-outline">{author.company}</p>
                  </div>
                </div>

                <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                  {author.bio || 'Contributing systems author.'}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-crisp flex items-center justify-between">
                <span className="text-xs text-outline font-semibold">
                  {author.paperCount || 1} Published Papers
                </span>
                <div className="space-x-2">
                  <button
                    type="button"
                    onClick={() => startEdit(author)}
                    className="text-xs px-2.5 py-1 rounded bg-primary/10 hover:bg-primary text-primary hover:text-white font-medium transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(author._id, author.name)}
                    className="text-xs px-2.5 py-1 rounded text-status-danger hover:bg-error-container/20 font-medium transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
