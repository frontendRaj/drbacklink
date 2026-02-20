import { useEffect, useMemo, useState } from 'react';
import { Copy, ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  createBlog,
  deleteBlog,
  fetchBlogLinks,
  fetchBlogs,
  updateBlog,
  uploadBlogImage,
} from '../services/blogApi';

const initialForm = {
  slug: '',
  title: '',
  excerpt: '',
  category: '',
  author: '',
  date: '',
  readTime: '',
  featured: false,
  color: 'from-indigo-500 to-violet-600',
  image: '',
  contentText: '',
  metaTitle: '',
  metaDescription: '',
};

export function DashboardPage() {
  const [posts, setPosts] = useState([]);
  const [links, setLinks] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState('');

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [postData, linkData] = await Promise.all([fetchBlogs(), fetchBlogLinks()]);
      setPosts(postData);
      setLinks(linkData);
    } catch (err) {
      setError('Unable to load blog posts from backend dashboard.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const linksById = useMemo(() => {
    const map = new Map();
    links.forEach((item) => map.set(item.id, item.url));
    return map;
  }, [links]);

  function resetForm() {
    setForm(initialForm);
    setEditingId('');
  }

  function startEdit(post) {
    setEditingId(post.id);
    setForm({
      slug: post.slug || '',
      title: post.title || '',
      excerpt: post.excerpt || '',
      category: post.category || '',
      author: post.author || '',
      date: post.date || '',
      readTime: post.readTime || '',
      featured: Boolean(post.featured),
      color: post.color || 'from-indigo-500 to-violet-600',
      image: post.image || '',
      contentText: Array.isArray(post.content) ? post.content.join('\n\n') : '',
      metaTitle: post.metaTitle || '',
      metaDescription: post.metaDescription || '',
    });
    setMessage('Editing blog post.');
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    const payload = {
      slug: form.slug.trim(),
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      category: form.category.trim(),
      author: form.author.trim(),
      date: form.date.trim(),
      readTime: form.readTime.trim(),
      featured: Boolean(form.featured),
      color: form.color.trim() || 'from-indigo-500 to-violet-600',
      image: form.image.trim(),
      content: form.contentText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      metaTitle: form.metaTitle.trim() || form.title.trim(),
      metaDescription: form.metaDescription.trim() || form.excerpt.trim(),
    };

    try {
      if (editingId) {
        await updateBlog(editingId, payload);
        setMessage('Blog post updated.');
      } else {
        await createBlog(payload);
        setMessage('Blog post created.');
      }
      await loadData();
      resetForm();
    } catch (err) {
      const apiMessage = err?.response?.data?.message;
      setError(apiMessage || 'Unable to save blog post.');
    } finally {
      setSaving(false);
    }
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setUploadingImage(true);
    setError('');
    setMessage('');

    try {
      const result = await uploadBlogImage(file);
      setForm((prev) => ({ ...prev, image: result.image }));
      setMessage('Image uploaded.');
    } catch (err) {
      const apiMessage = err?.response?.data?.message;
      setError(apiMessage || 'Image upload failed.');
    } finally {
      setUploadingImage(false);
      event.target.value = '';
    }
  }

  async function handleDelete(id) {
    const approved = window.confirm('Delete this blog post?');
    if (!approved) {
      return;
    }

    setError('');
    setMessage('');
    try {
      await deleteBlog(id);
      setMessage('Blog post deleted.');
      if (editingId === id) {
        resetForm();
      }
      await loadData();
    } catch (err) {
      setError('Unable to delete blog post.');
    }
  }

  async function copyLink(url) {
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Link copied.');
    } catch (err) {
      setError('Copy failed.');
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr,1.9fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">Blog Posting Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">Create and manage posts from backend.</p>

          <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
            <input
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Title"
              required
            />
            <input
              value={form.slug}
              onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Slug (example: my-post)"
              required
            />
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              rows={2}
              placeholder="Excerpt"
              required
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder="Category"
                required
              />
              <input
                value={form.author}
                onChange={(e) => setForm((prev) => ({ ...prev, author: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder="Author"
                required
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={form.date}
                onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder="Date (e.g. Feb 19, 2026)"
                required
              />
              <input
                value={form.readTime}
                onChange={(e) => setForm((prev) => ({ ...prev, readTime: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder="Read time (e.g. 5 min read)"
                required
              />
            </div>
            <input
              value={form.color}
              onChange={(e) => setForm((prev) => ({ ...prev, color: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Gradient classes"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="text-xs text-slate-500">
              {uploadingImage ? 'Uploading image...' : 'Upload blog image (max 5MB).'}
            </div>
            {form.image ? (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                <img src={form.image} alt="Preview" className="h-32 w-full rounded object-cover" />
                <div className="mt-2 flex items-center gap-2">
                  <code className="rounded bg-white px-2 py-1 text-xs text-slate-600 ring-1 ring-slate-200">
                    {form.image}
                  </code>
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, image: '' }))}
                    className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : null}
            <textarea
              value={form.contentText}
              onChange={(e) => setForm((prev) => ({ ...prev, contentText: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              rows={6}
              placeholder="Content paragraphs (one paragraph per line)"
              required
            />
            <input
              value={form.metaTitle}
              onChange={(e) => setForm((prev) => ({ ...prev, metaTitle: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Meta title"
            />
            <textarea
              value={form.metaDescription}
              onChange={(e) => setForm((prev) => ({ ...prev, metaDescription: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              rows={2}
              placeholder="Meta description"
            />
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
              />
              Featured post
            </label>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={saving || uploadingImage}
                className="inline-flex items-center gap-1 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
              >
                <Plus size={15} />
                {saving ? 'Saving...' : editingId ? 'Update Post' : 'Create Post'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Existing Blog Posts</h2>
          <p className="mt-1 text-sm text-slate-500">Edit, delete, open and copy post links.</p>

          {loading && <p className="mt-4 text-sm text-slate-500">Loading posts...</p>}
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          {message && <p className="mt-4 text-sm text-emerald-600">{message}</p>}

          {!loading && !error && (
            <div className="mt-4 space-y-3">
              {posts.map((post) => {
                const url = linksById.get(post.id) || `${window.location.origin}/blog/${post.slug}`;
                return (
                  <div key={post.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{post.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {post.category} · {post.date} · {post.readTime}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(post)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          <Pencil size={13} /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 ring-1 ring-red-200"
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-indigo-600 ring-1 ring-slate-200"
                      >
                        <ExternalLink size={14} /> Open link
                      </a>
                      <button
                        type="button"
                        onClick={() => copyLink(url)}
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                      >
                        <Copy size={14} /> Copy link
                      </button>
                      <code className="rounded-md bg-white px-2 py-1 text-xs text-slate-600 ring-1 ring-slate-200">
                        {url}
                      </code>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
