<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="text-center">
      <div class="mb-8">
        <h1 class="text-9xl font-bold text-gray-300">404</h1>
      </div>
      
      <div class="mb-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">
          Sayfa Bulunamadı
        </h2>
        <p class="text-lg text-gray-600 max-w-md mx-auto">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
      </div> 
      <div class="mb-8">
        <ExclamationTriangleIcon class="h-24 w-24 text-gray-400 mx-auto" />
      </div>

      <div class="space-y-4">
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link
            to="/"
            class="btn btn-primary btn-lg"
          >
            <HomeIcon class="h-5 w-5 mr-2" />
            Ana Sayfaya Dön
          </router-link>
          
          <router-link
            to="/products"
            class="btn btn-outline btn-lg"
          >
            <ShoppingBagIcon class="h-5 w-5 mr-2" />
            Ürünleri İncele
          </router-link>
        </div>
        
        <button
          @click="goBack"
          class="btn btn-ghost"
        >
          <ArrowLeftIcon class="h-5 w-5 mr-2" />
          Geri Dön
        </button>
      </div>
 
      <div class="mt-12 max-w-md mx-auto">
        <p class="text-sm text-gray-500 mb-4">
          Aradığınızı bulamadınız mı? Arama yaparak istediğinizi bulabilirsiniz:
        </p>
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Ürün ara..."
            class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            @keyup.enter="handleSearch"
          />
          <MagnifyingGlassIcon class="absolute left-3 top-4 h-5 w-5 text-gray-400" />
        </div>
      </div>
 
      <div class="mt-12">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          Popüler Sayfalar
        </h3>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link
            to="/products?category=Telefon"
            class="text-primary-600 hover:text-primary-700 underline"
          >
            Telefonlar
          </router-link>
          <router-link
            to="/products?category=Laptop"
            class="text-primary-600 hover:text-primary-700 underline"
          >
            Laptoplar
          </router-link>
          <router-link
            to="/products?featured=true"
            class="text-primary-600 hover:text-primary-700 underline"
          >
            Öne Çıkan Ürünler
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  ExclamationTriangleIcon,
  HomeIcon,
  ShoppingBagIcon,
  ArrowLeftIcon,
  MagnifyingGlassIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'NotFound',
  components: {
    ExclamationTriangleIcon,
    HomeIcon,
    ShoppingBagIcon,
    ArrowLeftIcon,
    MagnifyingGlassIcon
  },
  setup() {
    const router = useRouter()
    const searchQuery = ref('')
    
    function goBack() {
      router.back()
    }
    
    function handleSearch() {
      if (searchQuery.value.trim()) {
        router.push({
          name: 'Products',
          query: { search: searchQuery.value }
        })
      }
    }
    
    return {
      searchQuery,
      goBack,
      handleSearch
    }
  }
}
</script>