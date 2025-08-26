import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'

/**
 * API composable
 * API çağrıları için genel amaçlı composable
 */
export function useApi() {
  const toast = useToast()
  
  const isLoading = ref(false)
  const error = ref(null)
  const data = ref(null)
   
  const hasError = computed(() => !!error.value)
  const hasData = computed(() => !!data.value)
  
  /**
   * API çağrısı yap
   */
  async function execute(apiCall, options = {}) {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await apiCall()
      data.value = response
       
      if (options.successMessage) {
        toast.success(options.successMessage)
      }
      
      return response
      
    } catch (err) {
      error.value = err.response?.data?.message || err.message || 'Bir hata oluştu'
       
      if (options.showError !== false) {
        toast.error(error.value)
      }
      
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  /**
   * Error'ı temizle
   */
  function clearError() {
    error.value = null
  }
  
  /**
   * Data'yı temizle
   */
  function clearData() {
    data.value = null
  }
  
  /**
   * Tüm state'i temizle
   */
  function reset() {
    isLoading.value = false
    error.value = null
    data.value = null
  }
  
  return {
    // State
    isLoading,
    error,
    data,
    
    // Computed
    hasError,
    hasData,
    
    // Methods
    execute,
    clearError,
    clearData,
    reset
  }
}