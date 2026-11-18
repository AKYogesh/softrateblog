import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../services/api';

export default function AdminPostEditorPage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [activeTab, setActiveTab] = useState('write'); // 'write' or 'preview'
  const [statusMessage, setStatusMessage] = useState('');

  // Form Fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [featuredImageCaption, setFeaturedImageCaption] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState('draft'); // 'draft', 'published', 'scheduled'
  const [scheduledAt, setScheduledAt] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isTrending, setIsTrending] = useState(false);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  const textareaRef = useRef(null);

  useEffect(() => {
    const initData = async () => {
      try {
        const [catsRes, authsRes] = await Promise.all([
          api.getCategories(),
          api.getAuthors()
        ]);

        if (catsRes.success) {
          setCategories(catsRes.data);
          if (!isEdit && catsRes.data.length > 0) {
            setCategory(catsRes.data[0]._id);
          }
        }

        if (authsRes.success) {
          setAuthors(authsRes.data);
          if (!isEdit && authsRes.data.length > 0) {
            setAuthor(authsRes.data[0]._id);
          }
        }

        if (isEdit) {
          const postRes = await api.getAdminPost(id);
          if (postRes.success && postRes.data) {
            const p = postRes.data;
            setTitle(p.title || '');
            setSlug(p.slug || '');
            setExcerpt(p.excerpt || '');
            setContent(p.content || '');
            setFeaturedImage(p.featuredImage || '');
            setFeaturedImageCaption(p.featuredImageCaption || '');
            setCategory(p.category?._id || p.category || '');
            setAuthor(p.author?._id || p.author || '');
            setStatus(p.status || 'draft');
            if (p.scheduledAt) {
              const dt = new Date(p.scheduledAt);
              setScheduledAt(dt.toISOString().slice(0, 16));
            }
            setIsFeatured(!!p.isFeatured);
            setIsTrending(!!p.isTrending);
            setSeoTitle(p.seoTitle || '');
            setSeoDescription(p.seoDescription || '');
          }
        }
      } catch (err) {
        console.error('Error initializing post editor:', err);
      } finally {
        setLoading(false);
      }
    };

    initData();
  }, [id, isEdit]);

  // Automatic slug generation from title
  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!isEdit) {
      const generated = newTitle
        .toLowerCase()
        .trim()
        .replace(/[\s\W-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generated);
    }
  };

  // Image File Upload Handler
  const handleImageFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match(/image\/(jpeg|jpg|png|webp|gif|svg\+xml)/)) {
      alert('Please upload a valid image file (JPEG, PNG, WebP, GIF, SVG).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image file size exceeds the 5MB limit.');
      return;
    }

    setUploadingImage(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await api.uploadImage(formData);
      if (res.success && res.url) {
        setFeaturedImage(res.url);
        setStatusMessage('Image uploaded successfully.');
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (err) {
      alert(`Image upload failed: ${err.message}`);
    } finally {
      setUploadingImage(false);
    }
  };

  // Editor Formatting Helper
  const insertFormatting = (prefix, suffix = '', defaultText = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = content.substring(start, end) || defaultText;
    const replacement = `${prefix}${selected}${suffix}`;

    const newContent = content.substring(0, start) + replacement + content.substring(end);
    setContent(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }, 0);
  };

  const handleSave = async (targetStatus = status) => {
    if (!title.trim()) {
      alert('Article title is required.');
      return;
    }
    if (!content.trim()) {
      alert('Article content cannot be empty.');
      return;
    }
    if (!category) {
      alert('Please select an editorial category.');
      return;
    }
    if (!author) {
      alert('Please select an author profile.');
      return;
    }
    if (targetStatus === 'scheduled' && !scheduledAt) {
      alert('Please select a scheduled publication date and time.');
      return;
    }

    setSaving(true);
    setStatusMessage('Saving article...');

    const payload = {
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      featuredImageCaption,
      category,
      author,
      status: targetStatus,
      scheduledAt: targetStatus === 'scheduled' ? new Date(scheduledAt) : null,
      isFeatured,
      isTrending,
      seoTitle,
      seoDescription
    };

    try {
      if (isEdit) {
        const res = await api.updatePost(id, payload);
        if (res.success) {
          setStatus(targetStatus);
          setStatusMessage(`Article updated successfully (${targetStatus})!`);
          setTimeout(() => setStatusMessage(''), 3000);
        }
      } else {
        const res = await api.createPost(payload);
        if (res.success && res.data) {
          setStatusMessage(`Article created successfully (${targetStatus})!`);
          setTimeout(() => {
            navigate('/admin/posts');
          }, 1000);
        }
      }
    } catch (err) {
      alert(`Error saving article: ${err.message}`);
      setStatusMessage('');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Top Bar with Status & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-crisp">
        <div>
          <Link to="/admin/posts" className="text-xs text-primary font-medium hover:underline inline-flex items-center gap-1 mb-1">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Articles
          </Link>
          <h1 className="font-headline-lg text-headline-lg text-editorial-navy font-semibold">
            {isEdit ? 'Edit Publication' : 'Compose Publication'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {statusMessage && (
            <span className="font-label-sm text-label-sm text-status-success font-medium animate-fadeIn">
              ✓ {statusMessage}
            </span>
          )}

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('draft')}
            className="px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-variant text-editorial-navy text-sm font-medium transition-colors border border-crisp"
          >
            Save Draft
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('published')}
            className="px-5 py-2 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary text-sm font-medium transition-colors shadow-sm"
          >
            {saving ? 'Publishing...' : 'Publish Live Now'}
          </button>
        </div>
      </div>

      {/* Main 2-Column Studio Grid: Left 8 cols Editor, Right 4 cols Metadata */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (8 cols): Title, Excerpt, Rich Content */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Article Title */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-crisp shadow-sm space-y-4">
            <div>
              <label className="block font-label-md text-label-md uppercase tracking-wider text-editorial-navy font-semibold mb-1">
                Article Title *
              </label>
              <input
                type="text"
                required
                className="w-full bg-surface-container-low px-4 py-3 rounded-lg font-headline-md text-headline-md text-editorial-navy placeholder:text-outline border border-crisp focus:outline-none focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest"
                placeholder="e.g. Distributed Consensus in High-Throughput Stream Fabrics"
                value={title}
                onChange={handleTitleChange}
              />
            </div>

            {/* Slug */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-1">
                Canonical URL Slug
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-outline font-mono">/article/</span>
                <input
                  type="text"
                  className="flex-1 bg-surface-container-low px-3 py-1.5 rounded-lg text-sm font-mono text-on-surface border border-crisp focus:outline-none focus:ring-1 focus:ring-primary"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                />
              </div>
            </div>

            {/* Excerpt */}
            <div>
              <label className="block font-label-md text-label-md uppercase tracking-wider text-editorial-navy font-semibold mb-1">
                Executive Excerpt / Lead Summary *
              </label>
              <textarea
                rows={2}
                className="w-full bg-surface-container-low p-3 rounded-lg text-body-ui font-body-ui text-on-surface placeholder:text-outline border border-crisp focus:outline-none focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest"
                placeholder="2-3 sentence technical abstract summarizing the findings and architecture."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
              />
            </div>
          </div>

          {/* Rich Content Editor */}
          <div className="bg-surface-container-lowest rounded-xl border border-crisp shadow-sm overflow-hidden">
            
            {/* Tab Header & WYSIWYG Toolbar */}
            <div className="border-b border-crisp bg-cms-surface-subtle p-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 border-r border-crisp pr-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('write')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeTab === 'write' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Editor
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeTab === 'preview' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Live Preview
                </button>
              </div>

              {/* Formatting Action Buttons (Requirement 8.B) */}
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => insertFormatting('## ', '', 'Section Heading')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs font-bold"
                  title="Heading 2"
                >
                  H2
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('### ', '', 'Subsection Heading')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs font-bold"
                  title="Heading 3"
                >
                  H3
                </button>
                <span className="w-px h-4 bg-crisp mx-1"></span>
                <button
                  type="button"
                  onClick={() => insertFormatting('**', '**', 'bold text')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs font-bold"
                  title="Bold"
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('*', '*', 'italic text')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs italic font-serif"
                  title="Italic"
                >
                  I
                </button>
                <span className="w-px h-4 bg-crisp mx-1"></span>
                <button
                  type="button"
                  onClick={() => insertFormatting('> ', '', 'Pull quote or key architectural takeaway')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs"
                  title="Blockquote"
                >
                  <span className="material-symbols-outlined text-sm">format_quote</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('- ', '', 'List item')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs"
                  title="Bullet list"
                >
                  <span className="material-symbols-outlined text-sm">format_list_bulleted</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('```python\n', '\n```', '# Python code snippet\ndef evaluate():\n    pass')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs"
                  title="Code block"
                >
                  <span className="material-symbols-outlined text-sm">code</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('[', '](https://example.com)', 'Link text')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs"
                  title="Hyperlink"
                >
                  <span className="material-symbols-outlined text-sm">link</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('| Metric | v1 | v2 |\n| --- | --- | --- |\n| Latency | 12ms | 8ms |\n', '', '')}
                  className="p-1.5 rounded hover:bg-surface-container text-editorial-navy text-xs"
                  title="Table"
                >
                  <span className="material-symbols-outlined text-sm">table</span>
                </button>
              </div>
            </div>

            {/* Editor Textarea vs Live Preview */}
            {activeTab === 'write' ? (
              <textarea
                ref={textareaRef}
                rows={18}
                className="w-full p-6 text-sm font-mono text-on-surface bg-surface-container-lowest focus:outline-none resize-y leading-relaxed"
                placeholder="Write the article in HTML or Markdown..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            ) : (
              <div className="p-8 prose prose-slate max-w-none min-h-[400px] bg-surface-container-lowest">
                <div dangerouslySetInnerHTML={{ __html: content }} />
              </div>
            )}
          </div>

          {/* SEO Metadata Box */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-crisp shadow-sm space-y-4">
            <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">search</span>
              SEO & Social Metadata
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block font-label-sm text-label-sm text-outline uppercase font-semibold mb-1">
                  Meta Title
                </label>
                <input
                  type="text"
                  placeholder={title || 'Article SEO Title (defaults to title)'}
                  className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block font-label-sm text-label-sm text-outline uppercase font-semibold mb-1">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  placeholder={excerpt || 'Meta description for Google and social previews'}
                  className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface border border-crisp focus:outline-none"
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (4 cols): Featured Image, Category, Author, Publishing Status */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Publication State & Scheduling Workflow */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-crisp shadow-sm space-y-4">
            <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
              Publication Workflow
            </h3>

            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 rounded-lg border border-crisp cursor-pointer hover:bg-surface-container-low transition-colors">
                <input
                  type="radio"
                  name="status"
                  value="draft"
                  checked={status === 'draft'}
                  onChange={() => setStatus('draft')}
                  className="text-primary focus:ring-primary"
                />
                <div>
                  <span className="font-semibold text-editorial-navy text-sm block">Save as Draft</span>
                  <span className="text-xs text-outline">Visible only inside CMS editor</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg border border-crisp cursor-pointer hover:bg-surface-container-low transition-colors">
                <input
                  type="radio"
                  name="status"
                  value="published"
                  checked={status === 'published'}
                  onChange={() => setStatus('published')}
                  className="text-primary focus:ring-primary"
                />
                <div>
                  <span className="font-semibold text-editorial-navy text-sm block">Publish Now</span>
                  <span className="text-xs text-outline">Immediately visible in public catalog</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg border border-crisp cursor-pointer hover:bg-surface-container-low transition-colors">
                <input
                  type="radio"
                  name="status"
                  value="scheduled"
                  checked={status === 'scheduled'}
                  onChange={() => setStatus('scheduled')}
                  className="text-primary focus:ring-primary"
                />
                <div>
                  <span className="font-semibold text-editorial-navy text-sm block">Schedule Publication</span>
                  <span className="text-xs text-outline">Auto-publishes at target timestamp</span>
                </div>
              </label>
            </div>

            {/* Scheduled Datetime Picker (Requirement 8.F) */}
            {status === 'scheduled' && (
              <div className="p-3 bg-surface-container-low rounded-lg border border-crisp space-y-2 animate-fadeIn">
                <label className="block text-xs font-semibold text-editorial-navy uppercase tracking-wider">
                  Target Publication Date & Time
                </label>
                <input
                  type="datetime-local"
                  required
                  className="w-full bg-surface-container-lowest px-3 py-2 rounded-lg border border-crisp text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                />
                <p className="text-[11px] text-outline">
                  The automated cron scheduler will publish this post at the exact wall time.
                </p>
              </div>
            )}

            {/* Feature Flags */}
            <div className="pt-2 border-t border-crisp space-y-2">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-editorial-navy">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-primary focus:ring-primary"
                />
                <span>Pin as Primary Featured Story</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-editorial-navy">
                <input
                  type="checkbox"
                  checked={isTrending}
                  onChange={(e) => setIsTrending(e.target.checked)}
                  className="rounded text-primary focus:ring-primary"
                />
                <span>Include in Trending Triad</span>
              </label>
            </div>
          </div>

          {/* Featured Image Upload (Requirement 8.B) */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-crisp shadow-sm space-y-4">
            <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
              Featured Image
            </h3>

            {featuredImage ? (
              <div className="relative aspect-video rounded-lg overflow-hidden bg-surface-container border border-crisp">
                <img src={featuredImage} alt="Featured Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setFeaturedImage('')}
                  className="absolute top-2 right-2 bg-editorial-navy/80 hover:bg-editorial-navy text-white p-1 rounded-full text-xs"
                  title="Remove image"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-crisp rounded-xl p-6 text-center hover:bg-surface-container-low transition-colors">
                <span className="material-symbols-outlined text-3xl text-outline mb-1">cloud_upload</span>
                <p className="text-xs text-on-surface font-medium mb-1">Upload article hero image</p>
                <p className="text-[11px] text-outline mb-3">PNG, JPEG, WebP up to 5MB</p>
                <label className="inline-block px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-xs font-medium cursor-pointer transition-colors">
                  {uploadingImage ? 'Uploading...' : 'Browse Computer'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageFileChange}
                    disabled={uploadingImage}
                  />
                </label>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-outline uppercase mb-1">Or Paste Image URL</label>
              <input
                type="text"
                placeholder="https://..."
                className="w-full bg-surface-container-low px-3 py-1.5 rounded-lg text-xs text-on-surface border border-crisp focus:outline-none"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-outline uppercase mb-1">Figure Caption</label>
              <input
                type="text"
                placeholder="e.g. Canonical Distributed Architecture Fabric"
                className="w-full bg-surface-container-low px-3 py-1.5 rounded-lg text-xs text-on-surface border border-crisp focus:outline-none"
                value={featuredImageCaption}
                onChange={(e) => setFeaturedImageCaption(e.target.value)}
              />
            </div>
          </div>

          {/* Taxonomy & Author Selection */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-crisp shadow-sm space-y-4">
            <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">
              Taxonomy & Fellow
            </h3>

            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">
                Category Track *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg border border-crisp text-sm text-on-surface cursor-pointer focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-editorial-navy uppercase mb-1">
                Author Fellow *
              </label>
              <select
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg border border-crisp text-sm text-on-surface cursor-pointer focus:outline-none"
              >
                {authors.map((a) => (
                  <option key={a._id} value={a._id}>{a.name} ({a.role})</option>
                ))}
              </select>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
