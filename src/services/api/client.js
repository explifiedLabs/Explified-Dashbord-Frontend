import axios from 'axios'

const baseURL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  'http://localhost:5000'

const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalizedError = {
      status: error?.response?.status || 500,
      message:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        'Request failed',
      data: error?.response?.data || null,
    }
    return Promise.reject(normalizedError)
  },
)

export default apiClient
