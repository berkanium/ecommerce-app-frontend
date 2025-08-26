import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { orderService } from '@/services/orderService'
import { PAGINATION } from '@/utils/constants'

/**
 * Orders Store
 * Sipariş yönetimi state yönetimi
 */
export const useOrdersStore = defineStore('orders', () => {
  // State
  const orders = ref([])
  const currentOrder = ref(null)
  const isLoading = ref(false)
  const pagination = ref({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: PAGINATION.DEFAULT_ORDER_LIMIT
  })
  
  // Getters
  const hasOrders = computed(() => orders.value.length > 0)
  const hasNextPage = computed(() => pagination.value.currentPage < pagination.value.totalPages)
  const hasPrevPage = computed(() => pagination.value.currentPage > 1)
  
  /**
   * Kullanıcı siparişlerini getir
   */
  async function getUserOrders(params = {}) {
    try {
      isLoading.value = true
      
      const queryParams = {
        page: params.page || pagination.value.currentPage,
        limit: params.limit || pagination.value.itemsPerPage,
        ...params
      }
      
      const response = await orderService.getUserOrders(queryParams)
      
      if (response.success) {
        orders.value = response.orders
        pagination.value = response.pagination
      }
      
      return response
    } catch (error) {
      console.error('Get user orders error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sipariş detayı getir
   */
  async function getOrderById(orderId) {
    try {
      isLoading.value = true
      
      const response = await orderService.getOrderById(orderId)
      
      if (response.success) {
        currentOrder.value = response.order
      }
      
      return response
    } catch (error) {
      console.error('Get order by ID error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Yeni sipariş oluştur
   */
  async function createOrder(orderData) {
    try {
      isLoading.value = true
      
      const response = await orderService.createOrder(orderData)
      
      if (response.success) {
        // Siparişleri güncelle
        await getUserOrders({ page: 1 })
      }
      
      return response
    } catch (error) {
      console.error('Create order error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Siparişi iptal et
   */
  async function cancelOrder(orderId, reason = '') {
    try {
      isLoading.value = true
      
      const response = await orderService.cancelOrder(orderId, reason)
      
      if (response.success) {
        // Mevcut sipariş güncellenmişse state'i güncelle
        if (currentOrder.value && currentOrder.value._id === orderId) {
          currentOrder.value = response.order
        }
        
        // Siparişler listesini güncelle
        const orderIndex = orders.value.findIndex(o => o._id === orderId)
        if (orderIndex > -1) {
          orders.value[orderIndex] = response.order
        }
      }
      
      return response
    } catch (error) {
      console.error('Cancel order error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sayfa değiştir
   */
  async function changePage(page) {
    try {
      return await getUserOrders({ page })
    } catch (error) {
      console.error('Change page error:', error)
      throw error
    }
  }
  
  return {
    // State
    orders,
    currentOrder,
    isLoading,
    pagination,
    
    // Getters
    hasOrders,
    hasNextPage,
    hasPrevPage,
    
    // Actions
    getUserOrders,
    getOrderById,
    createOrder,
    cancelOrder,
    changePage
  }
})