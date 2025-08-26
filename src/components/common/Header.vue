<template>
  <header class="bg-white shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between py-4">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <img src="/logo.svg" alt="Logo" class="h-8 w-8" />
          <span class="text-xl font-bold text-primary-600">E-Commerce</span>
        </router-link>

        <!-- Search Bar -->
        <div class="flex-1 max-w-xl mx-8">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Ürün ara..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              @keyup.enter="handleSearch"
            />
            <MagnifyingGlassIcon class="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <!-- Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <router-link
            to="/"
            class="text-gray-700 hover:text-primary-600 transition-colors"
          >
            Ana Sayfa
          </router-link>
          <router-link
            to="/products"
            class="text-gray-700 hover:text-primary-600 transition-colors"
          >
            Ürünler
          </router-link>
          
          <!-- Cart Icon -->
          <button
            @click="toggleCart"
            class="relative p-2 text-gray-700 hover:text-primary-600 transition-colors"
          >
            <ShoppingCartIcon class="h-6 w-6" />
            <span
              v-if="cartItemCount > 0"
              class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
            >
              {{ cartItemCount }}
            </span>
          </button>

          <!-- User Menu -->
          <div v-if="isAuthenticated" class="relative">
            <button
              @click="showUserMenu = !showUserMenu"
              class="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <UserCircleIcon class="h-6 w-6" />
              <span>{{ userName }}</span>
              <ChevronDownIcon class="h-4 w-4" />
            </button>

            <!-- User Dropdown -->
            <div
              v-if="showUserMenu"
              class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
            >
              <router-link
                to="/profile"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                @click="showUserMenu = false"
              >
                Profilim
              </router-link>
              <router-link
                to="/orders"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                @click="showUserMenu = false"
              >
                Siparişlerim
              </router-link>
              <div v-if="isAdmin" class="border-t border-gray-100">
                <router-link
                  to="/admin"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  @click="showUserMenu = false"
                >
                  Admin Paneli
                </router-link>
              </div>
              <div class="border-t border-gray-100">
                <button
                  @click="handleLogout"
                  class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          </div>

          <!-- Auth Buttons -->
          <div v-else class="flex items-center space-x-4">
            <router-link
              to="/login"
              class="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Giriş Yap
            </router-link>
            <router-link
              to="/register"
              class="btn btn-primary btn-sm"
            >
              Kayıt Ol
            </router-link>
          </div>
        </nav>

        <!-- Mobile Menu Button -->
        <button
          @click="showMobileMenu = !showMobileMenu"
          class="md:hidden p-2 text-gray-700 hover:text-primary-600"
        >
          <Bars3Icon v-if="!showMobileMenu" class="h-6 w-6" />
          <XMarkIcon v-else class="h-6 w-6" />
        </button>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="showMobileMenu"
        class="md:hidden border-t border-gray-200 py-4"
      >
        <nav class="flex flex-col space-y-4">
          <router-link
            to="/"
            class="text-gray-700 hover:text-primary-600 transition-colors"
            @click="showMobileMenu = false"
          >
            Ana Sayfa
          </router-link>
          <router-link
            to="/products"
            class="text-gray-700 hover:text-primary-600 transition-colors"
            @click="showMobileMenu = false"
          >
            Ürünler
          </router-link>
          
          <div v-if="isAuthenticated" class="border-t border-gray-200 pt-4">
            <router-link
              to="/profile"
              class="block text-gray-700 hover:text-primary-600 transition-colors mb-2"
              @click="showMobileMenu = false"
            >
              Profilim
            </router-link>
            <router-link
              to="/orders"
              class="block text-gray-700 hover:text-primary-600 transition-colors mb-2"
              @click="showMobileMenu = false"
            >
              Siparişlerim
            </router-link>
            <button
              @click="handleLogout"
              class="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Çıkış Yap
            </button>
          </div>
          
          <div v-else class="border-t border-gray-200 pt-4 flex flex-col space-y-2">
            <router-link
              to="/login"
              class="text-gray-700 hover:text-primary-600 transition-colors"
              @click="showMobileMenu = false"
            >
              Giriş Yap
            </router-link>
            <router-link
              to="/register"
              class="btn btn-primary btn-sm w-fit"
              @click="showMobileMenu = false"
            >
              Kayıt Ol
            </router-link>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from './composables/useAuth'
import { useCart } from './composables/useCart'
import { useDebounce } from './composables/useDebounce'
import {
  MagnifyingGlassIcon,
  ShoppingCartIcon,
  UserCircleIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'Header',
  components: {
    MagnifyingGlassIcon,
    ShoppingCartIcon,
    UserCircleIcon,
    ChevronDownIcon,
    Bars3Icon,
    XMarkIcon
  },
  setup() {
    const router = useRouter()
    const { isAuthenticated, user, isAdmin, logout } = useAuth()
    const { cartItemCount, toggleDrawer } = useCart()
    
    const searchQuery = ref('')
    const showUserMenu = ref(false)
    const showMobileMenu = ref(false)
    
    const userName = computed(() => user.value?.firstName || 'Kullanıcı')
    const debouncedSearchQuery = useDebounce(searchQuery)
    
    // Search functionality
    function handleSearch() {
      if (searchQuery.value.trim()) {
        router.push({
          name: 'Products',
          query: { search: searchQuery.value }
        })
      }
    }
    
    // Cart functionality
    function toggleCart() {
      toggleDrawer()
    }
    
    // Auth functionality
    async function handleLogout() {
      showUserMenu.value = false
      showMobileMenu.value = false
      await logout()
    }
    
    // Close menus when clicking outside
    function handleClickOutside(event) {
      if (showUserMenu.value && !event.target.closest('.relative')) {
        showUserMenu.value = false
      }
    }
    
    onMounted(() => {
      document.addEventListener('click', handleClickOutside)
    })
    
    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })
    
    return {
      searchQuery,
      showUserMenu,
      showMobileMenu,
      isAuthenticated,
      userName,
      isAdmin,
      cartItemCount,
      handleSearch,
      toggleCart,
      handleLogout
    }
  }
}
</script>