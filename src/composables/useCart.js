import { computed, ref } from 'vue'
import { useCartStore } from '../stores/cart'
import { useToast } from 'vue-toastification'

/**
 * Cart composable
 * Sepet işlemleri için tekrar kullanılabilir mantık
 */
export function useCart() {
  const cartStore = useCartStore()
  const toast = useToast()
  
  const isLoading = ref(false)
  const error = ref(null)
  
  // Computed properties
  const cart = computed(() => cartStore.cart)
  const cartItemCount = computed(() => cartStore.cartItemCount)
  const cartTotal = computed(() => cartStore.cartTotal)
  const isCartEmpty = computed(() => cartStore.isCartEmpty)
  const isDrawerOpen = computed(() => cartStore.isDrawerOpen)
  
  /**
   * Sepete ürün ekle
   */
  async function addToCart(productId, quantity = 1) {
    try {
      isLoading.value = true
      error.value = null
      
      await cartStore.addToCart(productId, quantity)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Ürün sepete eklenirken hata oluştu'
      toast.error(error.value)
      throw err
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
      error.value = null
      
      await cartStore.updateCartItem(productId, quantity)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Sepet güncellenirken hata oluştu'
      toast.error(error.value)
      throw err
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
      error.value = null
      
      await cartStore.removeFromCart(productId)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Ürün silinirken hata oluştu'
      toast.error(error.value)
      throw err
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
      error.value = null
      
      await cartStore.clearCart()
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Sepet temizlenirken hata oluştu'
      toast.error(error.value)
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Sepet drawer kontrolleri
   */
  function toggleDrawer() {
    cartStore.toggleDrawer()
  }
  
  function openDrawer() {
    cartStore.openDrawer()
  }
  
  function closeDrawer() {
    cartStore.closeDrawer()
  }
  
  /**
   * Sepetteki ürün miktarını artır
   */
  function increaseQuantity(productId) {
    const item = cart.value.items.find(item => item.product === productId)
    if (item) {
      updateCartItem(productId, item.quantity + 1)
    }
  }
  
  /**
   * Sepetteki ürün miktarını azalt
   */
  function decreaseQuantity(productId) {
    const item = cart.value.items.find(item => item.product === productId)
    if (item && item.quantity > 1) {
      updateCartItem(productId, item.quantity - 1)
    }
  }
  
  return {
    // State
    isLoading,
    error,
    
    // Computed
    cart,
    cartItemCount,
    cartTotal,
    isCartEmpty,
    isDrawerOpen,
    
    // Methods
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    toggleDrawer,
    openDrawer,
    closeDrawer,
    increaseQuantity,
    decreaseQuantity
  }
}