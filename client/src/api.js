// API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
const API_HOST = import.meta.env.VITE_API_HOST || ''

const getToken = () => localStorage.getItem('authToken')

// Centralized request helper — always sends auth token if available
const request = async (path, options = {}) => {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Request failed')
  }

  return await response.json()
}

// ──────────────────────────── Auth ────────────────────────────

export const registerUser = async (userData) => {
  return await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  })
}

export const loginUser = async (credentials) => {
  return await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  })
}

export const getCurrentUser = async () => {
  return await request('/auth/me')
}

// ──────────────────────────── Artisans ────────────────────────────

export const fetchArtisans = async (params = {}) => {
  const query = new URLSearchParams()
  if (params.category) query.set('category', params.category)
  if (params.search) query.set('search', params.search)
  const queryString = query.toString()
  return await request(`/artisans${queryString ? `?${queryString}` : ''}`)
}

export const fetchArtisanById = async (id) => {
  return await request(`/artisans/${id}`)
}

export const fetchArtisansByCategory = async (category) => {
  return await request(`/artisans?category=${encodeURIComponent(category)}`)
}

export const updateArtisanProfile = async (profileData) => {
  return await request('/artisans/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData)
  })
}

// ──────────────────────────── Items ────────────────────────────

export const getItems = async (params = {}) => {
  const query = new URLSearchParams()
  if (params.artisan) query.set('artisan', params.artisan)
  if (params.category) query.set('category', params.category)
  const queryString = query.toString()
  return await request(`/items${queryString ? `?${queryString}` : ''}`)
}

export const getItem = async (id) => {
  return await request(`/items/${id}`)
}

export const createItem = async (itemData) => {
  return await request('/items', {
    method: 'POST',
    body: JSON.stringify(itemData)
  })
}

export const updateItem = async (id, itemData) => {
  return await request(`/items/${id}`, {
    method: 'PUT',
    body: JSON.stringify(itemData)
  })
}

export const deleteItem = async (id) => {
  return await request(`/items/${id}`, {
    method: 'DELETE'
  })
}

// ──────────────────────────── Connection Test ────────────────────────────

export const testConnection = async () => {
  const response = await fetch(API_HOST || API_BASE_URL.replace('/api', ''))
  if (!response.ok) throw new Error('Failed to connect to backend')
  return await response.json()
}
