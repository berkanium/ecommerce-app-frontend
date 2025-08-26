import apiClient from './api'

/**
 * Sipariş API servisleri
 * Sipariş yönetimi ve takip
 */
export const orderService = {
  /**
   * Yeni sipariş oluştur
   * @param {Object} orderData - Sipariş bilgileri
   * @returns {Promise} API yanıtı
   */
  async createOrder(orderData) {
    const response = await apiClient.post('/orders', orderData)
    return response.data
  },

  /**
   * Kullanıcı siparişlerini getir
   * @param {Object} params - Sayfalama parametreleri
   * @returns {Promise} API yanıtı
   */
  async getUserOrders(params = {}) {
    const response = await apiClient.get('/orders', { params })
    return response.data
  },

  /** 
   * Sipariş detayını getir
   * @param {String} orderId - Sipariş ID'si 
   * @returns {Promise} API yanıtı
   */
  async getOrderById(orderId) {
    const response = await apiClient.get(`/orders/${orderId}`)
    return response.data
  },

  /**
   * Siparişi iptal et
   * @param {String} orderId - Sipariş ID'si
   * @param {String} reason - İptal nedeni
   * @returns {Promise} API yanıtı
   */
  async cancelOrder(orderId, reason) {
    const response = await apiClient.patch(`/orders/${orderId}/cancel`, {
      reason
    })
    return response.data
  }
}