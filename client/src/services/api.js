const rawBase = import.meta.env.VITE_API_URL;
const API_BASE = rawBase ? `${rawBase.replace(/\/$/, '')}/api` : '/api';

export const getAuthToken = () => {
  return localStorage.getItem('techpulse_token');
};

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('techpulse_token', token);
  } else {
    localStorage.removeItem('techpulse_token');
  }
};

export const apiFetch = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    ...options.headers
  };

  // If not FormData, set Content-Type to application/json
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const error = new Error(data.message || `Request failed with status ${res.status}`);
      error.status = res.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    console.error(`API Error on [${options.method || 'GET'}] ${endpoint}:`, err);
    throw err;
  }
};

// API Service Methods
export const api = {
  // Auth
  login: (credentials) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getMe: () => apiFetch('/auth/me'),
  logout: () => apiFetch('/auth/logout', { method: 'POST' }),

  // Public Articles
  getPosts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return apiFetch(`/posts?${q}`);
  },
  getFeaturedPost: () => apiFetch('/posts/featured'),
  getTrendingPosts: () => apiFetch('/posts/trending'),
  getEditorsPicks: () => apiFetch('/posts/editors-picks'),
  getRelatedPosts: (id) => apiFetch(`/posts/related/${id}`),
  getPostBySlug: (slug) => apiFetch(`/posts/${slug}`),
  likePost: (id) => apiFetch(`/posts/${id}/like`, { method: 'POST' }),

  // Categories & Tags & Authors
  getCategories: () => apiFetch('/categories'),
  getCategoryBySlug: (slug, params = {}) => {
    const q = new URLSearchParams(params).toString();
    return apiFetch(`/categories/${slug}?${q}`);
  },
  getTags: () => apiFetch('/tags'),
  getAuthors: () => apiFetch('/authors'),
  getAuthorBySlug: (slug) => apiFetch(`/authors/${slug}`),

  // Admin CMS
  getAdminStats: () => apiFetch('/admin/stats'),
  getAdminPosts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return apiFetch(`/admin/posts?${q}`);
  },
  getAdminPost: (id) => apiFetch(`/admin/posts/${id}`),
  createPost: (postData) => apiFetch('/admin/posts', { method: 'POST', body: JSON.stringify(postData) }),
  updatePost: (id, postData) => apiFetch(`/admin/posts/${id}`, { method: 'PUT', body: JSON.stringify(postData) }),
  deletePost: (id) => apiFetch(`/admin/posts/${id}`, { method: 'DELETE' }),
  togglePublishPost: (id) => apiFetch(`/admin/posts/${id}/publish`, { method: 'POST' }),

  // Admin Categories
  createCategory: (catData) => apiFetch('/admin/categories', { method: 'POST', body: JSON.stringify(catData) }),
  updateCategory: (id, catData) => apiFetch(`/admin/categories/${id}`, { method: 'PUT', body: JSON.stringify(catData) }),
  deleteCategory: (id) => apiFetch(`/admin/categories/${id}`, { method: 'DELETE' }),

  // Admin Authors
  createAuthor: (authorData) => apiFetch('/admin/authors', { method: 'POST', body: JSON.stringify(authorData) }),
  updateAuthor: (id, authorData) => apiFetch(`/admin/authors/${id}`, { method: 'PUT', body: JSON.stringify(authorData) }),
  deleteAuthor: (id) => apiFetch(`/admin/authors/${id}`, { method: 'DELETE' }),

  // Admin External News Discovery
  refreshNews: () => apiFetch('/admin/news/refresh', { method: 'POST' }),
  getNews: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return apiFetch(`/admin/news?${q}`);
  },
  updateNewsStatus: (id, status) => apiFetch(`/admin/news/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  convertNewsToDraft: (id) => apiFetch(`/admin/news/${id}/convert`, { method: 'POST' }),

  // Image Upload
  uploadImage: (formData) => apiFetch('/upload', { method: 'POST', body: formData })
};
