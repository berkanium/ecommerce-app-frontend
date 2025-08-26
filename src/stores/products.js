import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { productService } from '@/services/productService'
import { PAGINATION } from '@/utils/constants'

/**
 * Products Store
 * Ürün yönetimi state yönetimi
 */
export const useProductsStore = defineStore('products', () => {
  // State
  const products = ref([])
  const featuredProducts = ref([])
  const categories = ref([])
  const brands = ref([])
  const currentProduct = ref(null)
  const isLoading = ref(false)
  const pagination = ref({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: PAGINATION.DEFAULT_PRODUCT_LIMIT
  })
  const filters = ref({
    search: '',
    category: '',
    brand: '',
    minPrice: null,
    maxPrice: null,
    sortBy: 'createdAt',
    sortOrder: 'desc'
  })
  
  // Getters
  const hasProducts = computed(() => products.value.length > 0)
  const hasFeaturedProducts = computed(() => featuredProducts.value.length > 0)
  const hasCategories = computed(() => categories.value.length > 0)
  const hasBrands = computed(() => brands.value.length > 0)
  const hasNextPage = computed(() => pagination.value.currentPage < pagination.value.totalPages)
  const hasPrevPage = computed(() => pagination.value.currentPage > 1)
  
  /**
   * Ürün listesi getir
   */
  async function getProducts(params = {}) {
    try {
      isLoading.value = true
      
      const queryParams = {
        page: params.page || pagination.value.currentPage,
        limit: params.limit || pagination.value.itemsPerPage,
        ...filters.value,
        ...params
      }
      
      const response = await productService.getProducts(queryParams)
      
      if (response.success) {
        products.value = response.products
        pagination.value = response.pagination
      }
      
      return response
    } catch (error) {
      console.error('Get products error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Ürün detayı getir
   */
  async function getProductById(productId) {
    try {
      isLoading.value = true
      
      const response = await productService.getProductById(productId)
      
      if (response.success) {
        currentProduct.value = response.product
      }
      
      return response
    } catch (error) {
      console.error('Get product by ID error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Öne çıkan ürünleri getir
   */
  async function getFeaturedProducts(limit = 8) {
    try {
      const response = await productService.getFeaturedProducts(limit)
      
      if (response.success) {
        featuredProducts.value = response.products
      }
      
      return response
    } catch (error) {
      console.error('Get featured products error:', error)
      throw error
    }
  }
  
  /**
   * Kategorileri getir
   */
  async function getCategories() {
    try {
      const response = await productService.getCategories()
      
      if (response.success) {
        categories.value = response.categories
      }
      
      return response
    } catch (error) {
      console.error('Get categories error:', error)
      throw error
    }
  }
  
  /**
   * Markaları getir
   */
  async function getBrands() {
    try {
      const response = await productService.getBrands()
      
      if (response.success) {
        brands.value = response.brands
      }
      
      return response
    } catch (error) {
      console.error('Get brands error:', error)
      throw error
    }
  }
  
  /**
   * Ürün ara
   */
  async function searchProducts(query) {
    try {
      filters.value.search = query
      return await getProducts({ page: 1 })
    } catch (error) {
      console.error('Search products error:', error)
      throw error
    }
  }
  
  /**
   * Filtre uygula
   */
  async function applyFilters(newFilters) {
    try {
      filters.value = { ...filters.value, ...newFilters }
      return await getProducts({ page: 1 })
    } catch (error) {
      console.error('Apply filters error:', error)
      throw error
    }
  }
  
  /**
   * Filtreleri temizle
   */
  async function clearFilters() {
    try {
      filters.value = {
        search: '',
        category: '',
        brand: '',
        minPrice: null,
        maxPrice: null,
        sortBy: 'createdAt',
        sortOrder: 'desc'
      }
      return await getProducts({ page: 1 })
    } catch (error) {
      console.error('Clear filters error:', error)
      throw error
    }
  }
  
  /**
   * Sayfa değiştir
   */
  async function changePage(page) {
    try {
      return await getProducts({ page })
    } catch (error) {
      console.error('Change page error:', error)
      throw error
    }
  }
  
  /**
   * Sıralama değiştir
   */
  async function changeSort(sortBy, sortOrder = 'desc') {
    try {
      filters.value.sortBy = sortBy
      filters.value.sortOrder = sortOrder
      return await getProducts({ page: 1 })
    } catch (error) {
      console.error('Change sort error:', error)
      throw error
    }
  }
  
  return {
    // State
    products,
    featuredProducts,
    categories,
    brands,
    currentProduct,
    isLoading,
    pagination,
    filters,
    
    // Getters
    hasProducts,
    hasFeaturedProducts,
    hasCategories,
    hasBrands,
    hasNextPage,
    hasPrevPage,
    
    // Actions
    getProducts,
    getProductById,
    getFeaturedProducts,
    getCategories,
    getBrands,
    searchProducts,
    applyFilters,
    clearFilters,
    changePage,
    changeSort
  }
})