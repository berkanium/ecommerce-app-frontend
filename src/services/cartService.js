import apiClient from './api'

/**
 * Sepet API servisleri
 * Sepet yönetimi ve işlemleri
 */
export const cartService = {
  /**
   * Sepeti getir
   * @returns {Promise} API yanıtı
   */
  async getCart() {
    const response = await apiClient.get('/cart')
    return response.data
  },

  /**
   * Sepete ürün ekle
   * @param {String} productId - Ürün ID'si
   * @param {Number} quantity - Miktar
   * @returns {Promise} API yanıtı
   */
  async addToCart(productId, quantity = 1) {
    const response = await apiClient.post('/cart/add', {
      productId,
      quantity
    })
    return response.data
  },

  /**
   * Sepet ürünü güncelle
   * @param {String} productId - Ürün ID'si
   * @param {Number} quantity - Yeni miktar
   * @returns {Promise} API yanıtı
   */
  async updateCartItem(productId, quantity) {
    const response = await apiClient.put('/cart/update', {
      productId,
      quantity
    })
    return response.data
  },

  /**
   * Sepetten ürün sil
   * @param {String} productId - Ürün ID'si
   * @returns {Promise} API yanıtı
   */
  async removeFromCart(productId) {
    const response = await apiClient.delete(`/cart/remove/${productId}`)
    return response.data
  },

  /**
   * Sepeti temizle
   * @returns {Promise} API yanıtı
   */
  async clearCart() {
    const response = await apiClient.delete('/cart/clear')
    return response.data
  },

  /**
   * Sepeti kaydet
   * @returns {Promise} API yanıtı
   */
  async saveCart() {
    const response = await apiClient.post('/cart/save')
    return response.data
  },

  /**
   * Sepetleri birleştir
   * @param {String} sessionId - Session ID
   * @returns {Promise} API yanıtı
   */
  async mergeCart(sessionId) {
    const response = await apiClient.post('/cart/merge', { sessionId })
    return response.data
  }
}
