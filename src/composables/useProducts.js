import { ref, computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useToast } from 'vue-toastification'

/**
 * Products composable
 * Ürün işlemleri için tekrar kullanılabilir mantık
 */
export function useProducts() {
  const productsStore = useProductsStore()
  const toast = useToast()
  
  const isLoading = ref(false)
  const error = ref(null)
  
  // Computed properties
  const products = computed(() => productsStore.products)
  const featuredProducts = computed(() => productsStore.featuredProducts)
  const categories = computed(() => productsStore.categories)
  const brands = computed(() => productsStore.brands)
  const currentProduct = computed(() => productsStore.currentProduct)
  const pagination = computed(() => productsStore.pagination)
  const filters = computed(() => productsStore.filters)
  
  /**
   * Ürün listesi getir
   */
  async function getProducts(params = {}) {
    try {
      isLoading.value = true
      error.value = null
      
      await productsStore.getProducts(params)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Ürünler yüklenirken hata oluştu'
      toast.error(error.value)
      throw err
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
      error.value = null
      
      await productsStore.getProductById(productId)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Ürün detayı yüklenirken hata oluştu'
      toast.error(error.value)
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Öne çıkan ürünleri getir
   */
  async function getFeaturedProducts(limit = 8) {
    try {
      await productsStore.getFeaturedProducts(limit)
    } catch (err) {
      console.error('Featured products error:', err)
    }
  }
  
  /**
   * Kategorileri getir
   */
  async function getCategories() {
    try {
      await productsStore.getCategories()
    } catch (err) {
      console.error('Categories error:', err)
    }
  }
  
  /**
   * Markaları getir
   */
  async function getBrands() {
    try {
      await productsStore.getBrands()
    } catch (err) {
      console.error('Brands error:', err)
    }
  }
  
  /**
   * Ürün ara
   */
  async function searchProducts(query) {
    try {
      isLoading.value = true
      error.value = null
      
      await productsStore.searchProducts(query)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Arama yapılırken hata oluştu'
      toast.error(error.value)
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Filtre uygula
   */
  async function applyFilters(newFilters) {
    try {
      isLoading.value = true
      error.value = null
      
      await productsStore.applyFilters(newFilters)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Filtreler uygulanırken hata oluştu'
      toast.error(error.value)
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sayfa değiştir
   */
  async function changePage(page) {
    try {
      isLoading.value = true
      error.value = null
      
      await productsStore.changePage(page)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Sayfa yüklenirken hata oluştu'
      toast.error(error.value)
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  return {
    // State
    isLoading,
    error,
    
    // Computed
    products,
    featuredProducts,
    categories,
    brands,
    currentProduct,
    pagination,
    filters,
    
    // Methods
    getProducts,
    getProductById,
    getFeaturedProducts,
    getCategories,
    getBrands,
    searchProducts,
    applyFilters,
    changePage
  }
}