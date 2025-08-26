import { ref, watch } from 'vue'

/**
 * Local Storage composable
 * Local storage ile reactive state senkronizasyonu
 */
export function useLocalStorage(key, defaultValue = null) {
  const storedValue = localStorage.getItem(key)
  let initialValue = defaultValue
  
  if (storedValue) {
    try {
      initialValue = JSON.parse(storedValue)
    } catch (error) {
      console.error(`Error parsing localStorage value for key "${key}":`, error)
    }
  }
  
  const value = ref(initialValue)
  
  // Value değiştiğinde localStorage'a kaydet
  watch(value, (newValue) => {
    if (newValue === null || newValue === undefined) {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, JSON.stringify(newValue))
    }
  }, { deep: true })
  
  return value
}