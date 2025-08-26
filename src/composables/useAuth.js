import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useToast } from 'vue-toastification'

/**
 * Authentication composable
 * Kimlik doğrulama işlemleri için tekrar kullanılabilir mantık
 */
export function useAuth() {
  const router = useRouter()
  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const toast = useToast()
  
  const isLoading = ref(false)
  const error = ref(null)
  
  // Computed properties
  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)
  const isAdmin = computed(() => authStore.isAdmin)
  
  /**
   * Kullanıcı girişi
   */
  async function login(credentials) {
    try {
      isLoading.value = true
      error.value = null
      
      await authStore.login(credentials)
      
      // Sepetleri birleştir
      await cartStore.mergeCart()
      
      // Yönlendirme
      const redirectTo = router.currentRoute.value.query.redirect || '/'
      router.push(redirectTo)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Giriş yapılırken hata oluştu'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Kullanıcı kaydı
   */
  async function register(userData) {
    try {
      isLoading.value = true
      error.value = null
      
      await authStore.register(userData)
      
      // Sepetleri birleştir
      await cartStore.mergeCart()
      
      // Ana sayfaya yönlendir
      router.push('/')
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Kayıt olurken hata oluştu'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Çıkış yapma
   */
  async function logout() {
    try {
      await authStore.logout()
      router.push('/')
    } catch (err) {
      console.error('Logout error:', err)
    }
  }
  
  /**
   * Profil güncelleme
   */
  async function updateProfile(profileData) {
    try {
      isLoading.value = true
      error.value = null
      
      await authStore.updateProfile(profileData)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Profil güncellenirken hata oluştu'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Şifre değiştirme
   */
  async function changePassword(currentPassword, newPassword) {
    try {
      isLoading.value = true
      error.value = null
      
      await authStore.changePassword(currentPassword, newPassword)
      
    } catch (err) {
      error.value = err.response?.data?.message || 'Şifre değiştirilirken hata oluştu'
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
    isAuthenticated,
    user,
    isAdmin,
    
    // Methods
    login,
    register,
    logout,
    updateProfile,
    changePassword
  }
}