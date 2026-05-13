import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'https://api.mydropzone.cm/v1'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// Request interceptor — inject JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mdz_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle 401
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('mdz_token')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error.response?.data || error)
  }
)

export default api
