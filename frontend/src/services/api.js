import axios from 'axios';

/**
 * services/api.js
 * ----------------
 * The ONLY place in the app that talks to the backend. Every request goes
 * through the shared `client` axios instance below.
 *
 * Endpoint names match the existing backend exactly and are never changed:
 *   GET    /menu
 *   GET    /menu/search?q=
 *   POST   /admin/login
 *   POST   /admin/category
 *   PUT    /admin/category/:id
 *   DELETE /admin/category/:id
 *   POST   /admin/item
 *   PUT    /admin/item/:id
 *   DELETE /admin/item/:id
 *
 * ASSUMED JSON SHAPES (the endpoint list didn't specify payloads/responses —
 * adjust the small mapping helpers below if your Flask serializers differ):
 *
 *   GET /menu, GET /menu/search?q=
 *     -> [{ id, name, items: [{ id, name, price, category_id }] }, ...]
 *
 *   POST /admin/login   body: { code: "123456" }
 *     -> { token: "..." }              (stored and sent back as
 *                                        Authorization: Bearer <token>)
 *
 *   POST /admin/category body: { name }         -> { id, name, items: [] }
 *   PUT  /admin/category/:id body: { name }     -> { id, name }
 *   POST /admin/item body: { name, price, category_id } -> { id, name, price, category_id }
 *   PUT  /admin/item/:id body: { name?, price?, category_id? } -> { id, name, price, category_id }
 *
 * If your Flask routes return a different envelope (e.g. { data: ... } or
 * { success: true, category: ... }), the small `unwrap()` helper is the only
 * place you should need to touch.
 */

const TOKEN_KEY = 'kb_admin_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the admin token (if present) to every outgoing request.
client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Surface a consistent error shape and clear a stale token on 401.
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearToken();
    }
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

// If your backend wraps responses (e.g. { data: [...] }), unwrap here.
const unwrap = (res) => res.data?.data ?? res.data;

/* ------------------------------- Public menu ------------------------------ */

export function getMenu() {
  return client.get('/menu').then(unwrap);
}

export function searchMenu(query) {
  return client.get('/menu/search', { params: { q: query } }).then(unwrap);
}

/* --------------------------------- Admin auth ------------------------------ */

export function adminLogin(code) {
  return client.post('/admin/login', { code }).then(unwrap);
}

/* ------------------------------ Admin categories --------------------------- */

export function createCategory(payload) {
  return client.post('/admin/category', payload).then(unwrap);
}

export function updateCategory(id, payload) {
  return client.put(`/admin/category/${id}`, payload).then(unwrap);
}

export function deleteCategory(id) {
  return client.delete(`/admin/category/${id}`).then(unwrap);
}

/* -------------------------------- Admin items ------------------------------ */

export function createItem(payload) {
  return client.post('/admin/item', payload).then(unwrap);
}

export function updateItem(id, payload) {
  return client.put(`/admin/item/${id}`, payload).then(unwrap);
}

export function deleteItem(id) {
  return client.delete(`/admin/item/${id}`).then(unwrap);
}

export default client;
