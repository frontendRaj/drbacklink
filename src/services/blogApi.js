import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

export async function fetchBlogs(params = {}) {
  const response = await api.get('/blogs', { params });
  return response.data;
}

export async function fetchBlogLinks() {
  const response = await api.get('/blogs/dashboard/links');
  return response.data;
}

export async function fetchBlogBySlug(slug) {
  const response = await api.get(`/blogs/${slug}`);
  return response.data;
}

export async function createBlog(payload) {
  const response = await api.post('/blogs', payload);
  return response.data;
}

export async function updateBlog(id, payload) {
  const response = await api.put(`/blogs/${id}`, payload);
  return response.data;
}

export async function deleteBlog(id) {
  await api.delete(`/blogs/${id}`);
}

export async function uploadBlogImage(file) {
  const formData = new FormData();
  formData.append('image', file);
  const response = await api.post('/blogs/upload-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}
