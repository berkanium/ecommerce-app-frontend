import axios from 'axios'
import { useAuthStore } from '../stores/auth'
import { useToast } from 'vue-toastification'

/**
 * Axios API istemcisi yapılandırması
 * Backend ile iletişim için merkezi yapılandırma
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// Axios instance oluştur
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor - Token ekleme
apiClient.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()
    
    // Token varsa header'a ekle
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    
    // Session ID ekle (sepet için)
    if (authStore.sessionId) {
      config.headers['X-Session-ID'] = authStore.sessionId
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Error handling
apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const authStore = useAuthStore()
    const toast = useToast()
    
    const originalRequest = error.config
    
    // Token süresi dolmuş ve refresh token var
    if (error.response?.status === 401 && !originalRequest._retry && authStore.refreshToken) {
      originalRequest._retry = true
      
      try {
        await authStore.refreshAccessToken()
        // Yeni token ile tekrar dene
        originalRequest.headers.Authorization = `Bearer ${authStore.token}`
        return apiClient(originalRequest)
      } catch (refreshError) {
        // Refresh token da geçersiz, çıkış yap
        authStore.logout()
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }
    
    // Hata mesajını göster
    if (error.response?.data?.message) {
      toast.error(error.response.data.message)
    } else if (error.message) {
      toast.error(error.message)
    }
    
    return Promise.reject(error)
  }
)

export default apiClient