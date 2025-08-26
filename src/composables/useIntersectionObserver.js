import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Intersection Observer composable
 * Lazy loading ve scroll-based trigger'lar için
 */
export function useIntersectionObserver(options = {}) {
  const target = ref(null)
  const isIntersecting = ref(false)
  const observer = ref(null)
  
  const defaultOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
    ...options
  }
  
  onMounted(() => {
    if (target.value) {
      observer.value = new IntersectionObserver(
        ([entry]) => {
          isIntersecting.value = entry.isIntersecting
        },
        defaultOptions
      )
      
      observer.value.observe(target.value)
    }
  })
  
  onUnmounted(() => {
    if (observer.value) {
      observer.value.disconnect()
    }
  })
  
  return {
    target,
    isIntersecting
  }
}