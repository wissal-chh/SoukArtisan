// API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
const API_HOST = import.meta.env.VITE_API_HOST || 'http://localhost:3000'

const getToken = () => localStorage.getItem('authToken')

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

// Auth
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

// Artisans
export const fetchArtisans = async () => {
  const response = await fetch(`${API_BASE_URL}/artisans`)
  if (!response.ok) throw new Error('Failed to fetch artisans')
  return await response.json()
}

export const fetchArtisanById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/artisans/${id}`)
  if (!response.ok) throw new Error('Failed to fetch artisan')
  return await response.json()
}

export const fetchArtisansByCategory = async (category) => {
  const response = await fetch(`${API_BASE_URL}/artisans?category=${encodeURIComponent(category)}`)
  if (!response.ok) throw new Error('Failed to fetch artisans by category')
  return await response.json()
}

// Items
export const getItems = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/items`)
    if (!response.ok) throw new Error('Failed to fetch items')
    return await response.json()
  } catch (error) {
    console.error('Error fetching items:', error)
    throw error
  }
}

export const getItem = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/items/${id}`)
    if (!response.ok) throw new Error('Failed to fetch item')
    return await response.json()
  } catch (error) {
    console.error('Error fetching item:', error)
    throw error
  }
}

export const createItem = async (itemData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(itemData)
    })
    if (!response.ok) throw new Error('Failed to create item')
    return await response.json()
  } catch (error) {
    console.error('Error creating item:', error)
    throw error
  }
}

export const updateItem = async (id, itemData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/items/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(itemData)
    })
    if (!response.ok) throw new Error('Failed to update item')
    return await response.json()
  } catch (error) {
    console.error('Error updating item:', error)
    throw error
  }
}

export const deleteItem = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/items/${id}`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Failed to delete item')
    return await response.json()
  } catch (error) {
    console.error('Error deleting item:', error)
    throw error
  }
}

export const testConnection = async () => {
  try {
    const response = await fetch(API_HOST)
    if (!response.ok) throw new Error('Failed to connect to backend')
    return await response.json()
  } catch (error) {
    console.error('Error connecting to backend:', error)
    throw error
  }
}
