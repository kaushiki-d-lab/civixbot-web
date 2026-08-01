import axios from 'axios'

// Set VITE_API_URL in a .env file (see .env.example) or in your
// Vercel project's Environment Variables. Falls back to localhost
// for local development against `python app.py`.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({ baseURL: API_URL })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('civixbot_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const registerUser = (name, phone, email) =>
  api.post('/api/auth/register', { name, phone, email })

export const loginUser = (phone, email) =>
  api.post('/api/auth/login', { phone, email })

export const fileComplaint = (imageFile, description, gps) => {
  const form = new FormData()
  if (imageFile) form.append('image', imageFile)
  form.append('description', description)
  if (gps) form.append('gps', JSON.stringify(gps))
  return api.post('/api/complaints', form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const getMyComplaints = () => api.get('/api/complaints/my')

export default api
