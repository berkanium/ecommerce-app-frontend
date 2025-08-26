import { useAuthStore } from '../stores/auth'
import { useToast } from 'vue-toastification'

/**
 * Router navigation guards
 * Sayfa geçişlerinde yetkilendirme kontrolü
 */
export function setupGuards(router) { 
  router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()
    const toast = useToast()
     
    document.title = to.meta.title ? `${to.meta.title} - ${import.meta.env.VITE_APP_TITLE || 'E-Commerce'}` : (import.meta.env.VITE_APP_TITLE || 'E-Commerce')
     
    if (to.meta.description) {
      let metaDescription = document.querySelector('meta[name="description"]')
      if (metaDescription) {
        metaDescription.content = to.meta.description
      } else {
        metaDescription = document.createElement('meta')
        metaDescription.name = 'description'
        metaDescription.content = to.meta.description
        document.head.appendChild(metaDescription)
      }
    }
     
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      toast.warning('Bu sayfaya erişmek için giriş yapmalısınız')
      next({ name: 'Login', query: { redirect: to.fullPath } })
      return
    }
     
    if (to.meta.requiresAdmin && !authStore.isAdmin) {
      toast.error('Bu sayfaya erişim yetkiniz bulunmamaktadır')
      next({ name: 'Home' })
      return
    }
     
    if (to.meta.requiresGuest && authStore.isAuthenticated) {
      next({ name: 'Home' })
      return
    }
    
    next()
  })
   
  router.afterEach((to, from) => { 
    if (to.hash) {
      setTimeout(() => {
        const element = document.getElementById(to.hash.slice(1))
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  })
}