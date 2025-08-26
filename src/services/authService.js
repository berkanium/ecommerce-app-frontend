import apiClient from './api'

/**
 * Kimlik doğrulama API servisleri
 * Login, register, profile yönetimi
 */
export const authService = {
  /**
   * Kullanıcı kaydı
   * @param {Object} userData - Kullanıcı bilgileri
   * @returns {Promise} API yanıtı
   */
  async register(userData) {
    const response = await apiClient.post('/auth/register', userData)
    return response.data
  },

  /**
   * Kullanıcı girişi
   * @param {Object} credentials - Giriş bilgileri
   * @returns {Promise} API yanıtı
   */
  async login(credentials) {
    const response = await apiClient.post('/auth/login', credentials)
    return response.data
  },

  /**
   * Token yenileme
   * @param {String} refreshToken - Refresh token
   * @returns {Promise} API yanıtı
   */
  async refreshToken(refreshToken) {
    const response = await apiClient.post('/auth/refresh', { refreshToken })
    return response.data
  },

  /**
   * Çıkış yapma
   * @param {String} refreshToken - Refresh token
   * @returns {Promise} API yanıtı
   */
  async logout(refreshToken) {
    const response = await apiClient.post('/auth/logout', { refreshToken })
    return response.data
  },

  /**
   * Tüm cihazlardan çıkış
   * @returns {Promise} API yanıtı
   */
  async logoutAll() {
    const response = await apiClient.post('/auth/logout-all')
    return response.data
  },

  /**
   * Mevcut kullanıcı bilgilerini getir
   * @returns {Promise} API yanıtı
   */
  async getProfile() {
    const response = await apiClient.get('/auth/me')
    return response.data
  },

  /**
   * Profil güncelle
   * @param {Object} profileData - Profil bilgileri
   * @returns {Promise} API yanıtı
   */
  async updateProfile(profileData) {
    const response = await apiClient.put('/auth/profile', profileData)
    return response.data
  },

  /**
   * Şifre değiştir
   * @param {String} currentPassword - Mevcut şifre
   * @param {String} newPassword - Yeni şifre
   * @returns {Promise} API yanıtı
   */
  async changePassword(currentPassword, newPassword) {
    const response = await apiClient.put('/auth/change-password', {
      currentPassword,
      newPassword
    })
    return response.data
  }
}
