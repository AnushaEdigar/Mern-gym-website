import axios from 'axios';

const client = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
});

// Attach token automatically
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // Support both common header styles
    config.headers['x-auth-token'] = token;
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

export default async function api(url, method = 'GET', body = {}, headers = {}) {
  try {
    const res = await client.request({
      url,
      method,
      data: body,
      headers,
    });
    return res.data;
  } catch (err) {
    // Normalize error messages
    const msg =
      err?.response?.data?.msg ||
      err?.response?.data?.message ||
      err?.message ||
      'Request failed';
    throw new Error(msg);
  }
}
