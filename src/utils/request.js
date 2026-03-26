const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const buildUrl = (url) => {
  if (url.startsWith('http')) {
    return url
  }

  return `${API_BASE_URL}${url}`
}

export async function request(url, options = {}) {
  const token = localStorage.getItem('litchi-user-token') || ''
  const headers = new Headers(options.headers || {})
  const isFormData = options.body instanceof FormData

  if (!isFormData) {
    headers.set('Content-Type', 'application/json')
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(buildUrl(url), {
    method: options.method || 'GET',
    headers,
    body: isFormData ? options.body : options.body ? JSON.stringify(options.body) : undefined
  })

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text()

  if (!response.ok) {
    const message = typeof data === 'object' ? data.message : data
    throw new Error(message || '请求失败')
  }

  return data
}

export { API_BASE_URL }
