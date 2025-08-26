import apiClient from './api'

/**
 * Ürün API servisleri
 * Ürün listeleme, detay, arama
 */
export const productService = {
  /**
   * Ürün listesini getir
   * @param {Object} params - Filtreleme parametreleri
   * @returns {Promise} API yanıtı
   */
  async getProducts(params = {}) {
    const response = await apiClient.get('/products', { params })
    return response.data
  },

  /**
   * Ürün detayını getir
   * @param {String} productId - Ürün ID'si
   * @returns {Promise} API yanıtı
   */
  async getProductById(productId) {
    const response = await apiClient.get(`/products/${productId}`)
    return response.data
  },

  /**
   * Kategorileri getir
   * @returns {Promise} API yanıtı
   */
  async getCategories() {
    const response = await apiClient.get('/products/categories')
    return response.data
  },

  /**
   * Markaları getir
   * @returns {Promise} API yanıtı
   */
  async getBrands() {
    const response = await apiClient.get('/products/brands')
    return response.data
  },

  /**
   * Öne çıkan ürünleri getir
   * @param {Number} limit - Ürün sayısı
   * @returns {Promise} API yanıtı
   */
  async getFeaturedProducts(limit = 8) {
    const response = await apiClient.get('/products/featured', {
      params: { limit }
    })
    return response.data
  },

  /**
   * Ürün ara
   * @param {String} query - Arama sorgusu
   * @param {Object} filters - Filtreler
   * @returns {Promise} API yanıtı
   */
  async searchProducts(query, filters = {}) {
    const params = { search: query, ...filters }
    const response = await apiClient.get('/products', { params })
    return response.data
  }
}