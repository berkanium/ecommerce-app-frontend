import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { cartService } from '../services/cartService'
import { useAuthStore } from './auth'
import { useToast } from 'vue-toastification'

/**
 * Cart Store
 * Sepet yönetimi state yönetimi
 */
export const useCartStore = defineStore('cart', () => {
  const toast = useToast()
  const authStore = useAuthStore()
  
  // State
  const cart = ref({
    items: [],
    totalAmount: 0,
    totalItems: 0
  })
  const isLoading = ref(false)
  const isDrawerOpen = ref(false)
  
  // Getters
  const cartItemCount = computed(() => cart.value.totalItems)
  const cartTotal = computed(() => cart.value.totalAmount)
  const isCartEmpty = computed(() => cart.value.items.length === 0)
  
  /**
   * Sepeti başlat
   */
  async function initializeCart() {
    try {
      await getCart()
    } catch (error) {
      console.error('Cart initialization error:', error)
    }
  }
  
  /**
   * Sepeti getir
   */
  async function getCart() {
    try {
      isLoading.value = true
      
      const response = await cartService.getCart()
      
      if (response.success) {
        cart.value = response.cart
      }
    } catch (error) {
      console.error('Get cart error:', error)
      // Hata durumunda boş sepet
      cart.value = {
        items: [],
        totalAmount: 0,
        totalItems: 0
      }
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sepete ürün ekle
   */
  async function addToCart(productId, quantity = 1) {
    try {
      isLoading.value = true
      
      const response = await cartService.addToCart(productId, quantity)
      
      if (response.success) {
        cart.value = response.cart
        toast.success('Ürün sepete eklendi')
        
        // Sepet drawer'ını aç
        isDrawerOpen.value = true
      }
    } catch (error) {
      console.error('Add to cart error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sepet ürünü güncelle
   */
  async function updateCartItem(productId, quantity) {
    try {
      isLoading.value = true
      
      const response = await cartService.updateCartItem(productId, quantity)
      
      if (response.success) {
        cart.value = response.cart
        
        if (quantity === 0) {
          toast.info('Ürün sepetten kaldırıldı')
        } else {
          toast.success('Sepet güncellendi')
        }
      }
    } catch (error) {
      console.error('Update cart item error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sepetten ürün sil
   */
  async function removeFromCart(productId) {
    try {
      isLoading.value = true
      
      const response = await cartService.removeFromCart(productId)
      
      if (response.success) {
        cart.value = response.cart
        toast.info('Ürün sepetten kaldırıldı')
      }
    } catch (error) {
      console.error('Remove from cart error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sepeti temizle
   */
  async function clearCart() {
    try {
      isLoading.value = true
      
      const response = await cartService.clearCart()
      
      if (response.success) {
        cart.value = response.cart
        toast.info('Sepet temizlendi')
      }
    } catch (error) {
      console.error('Clear cart error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Login sonrası sepetleri birleştir
   */
  async function mergeCart() {
    try {
      if (authStore.sessionId) {
        await cartService.mergeCart(authStore.sessionId)
        await getCart()
      }
    } catch (error) {
      console.error('Merge cart error:', error)
    }
  }
  
  /**
   * Sepeti kaydet
   */
  async function saveCart() {
    try {
      await cartService.saveCart()
    } catch (error) {
      console.error('Save cart error:', error)
    }
  }
  
  /**
   * Sepet drawer'ını aç/kapat
   */
  function toggleDrawer() {
    isDrawerOpen.value = !isDrawerOpen.value
  }
  
  /**
   * Sepet drawer'ını kapat
   */
  function closeDrawer() {
    isDrawerOpen.value = false
  }
  
  /**
   * Sepet drawer'ını aç
   */
  function openDrawer() {
    isDrawerOpen.value = true
  }
  
  return {
    // State
    cart,
    isLoading,
    isDrawerOpen,
    
    // Getters
    cartItemCount,
    cartTotal,
    isCartEmpty,
    
    // Actions
    initializeCart,
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    mergeCart,
    saveCart,
    toggleDrawer,
    closeDrawer,
    openDrawer
  }
})