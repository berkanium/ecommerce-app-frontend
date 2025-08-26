import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '../services/authService'
import { STORAGE_KEYS } from '../utils/constants'
import { useToast } from 'vue-toastification'

/**
 * Authentication Store
 * Kullanıcı kimlik doğrulama ve yetkilendirme state yönetimi
 */
export const useAuthStore = defineStore('auth', () => {
  const toast = useToast()
  
  // State
  const user = ref(null)
  const token = ref(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN))
  const refreshToken = ref(localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN))
  const isLoading = ref(false)
  const sessionId = ref(localStorage.getItem(STORAGE_KEYS.SESSION_ID) || generateSessionId())
  
  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const userName = computed(() => user.value?.fullName || user.value?.firstName || 'Kullanıcı')
  
  /**
   * Session ID oluştur
   */
  function generateSessionId() {
    const id = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    localStorage.setItem(STORAGE_KEYS.SESSION_ID, id)
    return id
  }
  
  /**
   * Token ve kullanıcı bilgilerini localStorage'a kaydet
   */
  function saveToStorage() {
    if (token.value) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token.value)
    }
    if (refreshToken.value) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken.value)
    }
    if (user.value) {
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user.value))
    }
  }
  
  /**
   * localStorage'dan bilgileri temizle
   */
  function clearStorage() {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER_DATA)
  }
  
  /**
   * Uygulama başlatma - token kontrolü
   */
  async function initializeAuth() {
    try {
      const savedToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER_DATA)
      
      if (savedToken && savedUser) {
        token.value = savedToken
        user.value = JSON.parse(savedUser)
        
        // Token geçerli mi kontrol et
        await getProfile()
      }
    } catch (error) {
      console.error('Auth initialization error:', error)
      clearStorage()
    }
  }
  
  /**
   * Kullanıcı kaydı
   */
  async function register(userData) {
    try {
      isLoading.value = true
      
      const response = await authService.register(userData)
      
      if (response.success) {
        user.value = response.user
        token.value = response.tokens.accessToken
        refreshToken.value = response.tokens.refreshToken
        
        saveToStorage()
        toast.success('Hesap başarıyla oluşturuldu')
        
        return response
      }
    } catch (error) {
      console.error('Register error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Kullanıcı girişi
   */
  async function login(credentials) {
    try {
      isLoading.value = true
      
      const response = await authService.login(credentials)
      
      if (response.success) {
        user.value = response.user
        token.value = response.tokens.accessToken
        refreshToken.value = response.tokens.refreshToken
        
        saveToStorage()
        toast.success('Giriş başarılı')
        
        return response
      }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Çıkış yapma
   */
  async function logout() {
    try {
      if (refreshToken.value) {
        await authService.logout(refreshToken.value)
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // State'i temizle
      user.value = null
      token.value = null
      refreshToken.value = null
      
      clearStorage()
      toast.info('Çıkış yapıldı')
    }
  }
  
  /**
   * Tüm cihazlardan çıkış
   */
  async function logoutAll() {
    try {
      await authService.logoutAll()
      
      user.value = null
      token.value = null
      refreshToken.value = null
      
      clearStorage()
      toast.info('Tüm cihazlardan çıkış yapıldı')
    } catch (error) {
      console.error('Logout all error:', error)
      throw error
    }
  }
  
  /**
   * Token yenileme
   */
  async function refreshAccessToken() {
    try {
      if (!refreshToken.value) {
        throw new Error('Refresh token not found')
      }
      
      const response = await authService.refreshToken(refreshToken.value)
      
      if (response.success) {
        token.value = response.tokens.accessToken
        refreshToken.value = response.tokens.refreshToken
        
        saveToStorage()
        return response
      }
    } catch (error) {
      console.error('Token refresh error:', error)
      clearStorage()
      throw error
    }
  }
  
  /**
   * Profil bilgilerini getir
   */
  async function getProfile() {
    try {
      const response = await authService.getProfile()
      
      if (response.success) {
        user.value = response.user
        saveToStorage()
        return response
      }
    } catch (error) {
      console.error('Get profile error:', error)
      throw error
    }
  }
  
  /**
   * Profil güncelle
   */
  async function updateProfile(profileData) {
    try {
      isLoading.value = true
      
      const response = await authService.updateProfile(profileData)
      
      if (response.success) {
        user.value = response.user
        saveToStorage()
        toast.success('Profil güncellendi')
        return response
      }
    } catch (error) {
      console.error('Update profile error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Şifre değiştir
   */
  async function changePassword(currentPassword, newPassword) {
    try {
      isLoading.value = true
      
      const response = await authService.changePassword(currentPassword, newPassword)
      
      if (response.success) {
        toast.success('Şifre başarıyla değiştirildi')
        return response
      }
    } catch (error) {
      console.error('Change password error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  return {
    // State
    user,
    token,
    refreshToken,
    isLoading,
    sessionId,
    
    // Getters
    isAuthenticated,
    isAdmin,
    userName,
    
    // Actions
    initializeAuth,
    register,
    login,
    logout,
    logoutAll,
    refreshAccessToken,
    getProfile,
    updateProfile,
    changePassword
  }
})