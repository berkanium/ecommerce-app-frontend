import { ref, watch } from 'vue'

/**
 * Debounce composable
 * Kullanıcı girişlerini debounce etmek için
 */
export function useDebounce(value, delay = 300) {
  const debouncedValue = ref(value.value)
  
  watch(value, (newValue) => {
    const timeout = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay)
    
    return () => clearTimeout(timeout)
  })
  
  return debouncedValue
}