<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Page Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="container mx-auto px-4 py-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Ürünler</h1>
            <p class="text-gray-600 mt-2">
              {{ pagination.totalItems }} ürün bulundu
            </p>
          </div>
          
          <!-- Search -->
          <div class="flex items-center space-x-4">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Ürün ara..."
                class="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                @input="handleSearch"
              />
              <MagnifyingGlassIcon class="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Filters Sidebar -->
        <div class="w-full lg:w-64 flex-shrink-0">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 class="text-lg font-semibold mb-4">Filtreler</h2>
            
            <!-- Category Filter -->
            <div class="mb-6">
              <h3 class="font-medium mb-3">Kategori</h3>
              <div class="space-y-2">
                <label class="flex items-center">
                  <input
                    v-model="selectedCategory"
                    type="radio"
                    value=""
                    class="text-primary-600 focus:ring-primary-500"
                    @change="applyFilters"
                  />
                  <span class="ml-2 text-sm">Tümü</span>
                </label>
                <label
                  v-for="category in categories"
                  :key="category"
                  class="flex items-center"
                >
                  <input
                    v-model="selectedCategory"
                    type="radio"
                    :value="category"
                    class="text-primary-600 focus:ring-primary-500"
                    @change="applyFilters"
                  />
                  <span class="ml-2 text-sm">{{ category }}</span>
                </label>
              </div>
            </div>

            <!-- Brand Filter -->
            <div class="mb-6">
              <h3 class="font-medium mb-3">Marka</h3>
              <div class="space-y-2">
                <label class="flex items-center">
                  <input
                    v-model="selectedBrand"
                    type="radio"
                    value=""
                    class="text-primary-600 focus:ring-primary-500"
                    @change="applyFilters"
                  />
                  <span class="ml-2 text-sm">Tümü</span>
                </label>
                <label
                  v-for="brand in brands"
                  :key="brand"
                  class="flex items-center"
                >
                  <input
                    v-model="selectedBrand"
                    type="radio"
                    :value="brand"
                    class="text-primary-600 focus:ring-primary-500"
                    @change="applyFilters"
                  />
                  <span class="ml-2 text-sm">{{ brand }}</span>
                </label>
              </div>
            </div>

            <!-- Price Range -->
            <div class="mb-6">
              <h3 class="font-medium mb-3">Fiyat Aralığı</h3>
              <div class="space-y-3">
                <div>
                  <label class="block text-sm text-gray-700 mb-1">Min Fiyat</label>
                  <input
                    v-model="minPrice"
                    type="number"
                    placeholder="0"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    @input="applyFilters"
                  />
                </div>
                <div>
                  <label class="block text-sm text-gray-700 mb-1">Max Fiyat</label>
                  <input
                    v-model="maxPrice"
                    type="number"
                    placeholder="999999"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    @input="applyFilters"
                  />
                </div>
              </div>
            </div>

            <!-- Clear Filters -->
            <button
              @click="clearFilters"
              class="w-full btn btn-outline text-sm"
            >
              Filtreleri Temizle
            </button>
          </div>
        </div>

        <!-- Products Grid -->
        <div class="flex-1">
          <ProductList />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '@/composables/useProducts'
import { useDebounce } from '@/composables/useDebounce'
import ProductList from '@/components/product/ProductList.vue'
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

export default {
  name: 'Products',
  components: {
    ProductList,
    MagnifyingGlassIcon
  },
  setup() {
    const route = useRoute()
    const {
      categories,
      brands,
      pagination,
      getCategories,
      getBrands,
      searchProducts,
      applyFilters: storeApplyFilters,
      clearFilters: storeClearFilters
    } = useProducts()
    
    const searchQuery = ref(route.query.search || '')
    const selectedCategory = ref(route.query.category || '')
    const selectedBrand = ref(route.query.brand || '')
    const minPrice = ref(route.query.minPrice || '')
    const maxPrice = ref(route.query.maxPrice || '')
    
    const debouncedSearchQuery = useDebounce(searchQuery, 500)
    
    // Watch for search query changes
    watch(debouncedSearchQuery, (newQuery) => {
      if (newQuery) {
        searchProducts(newQuery)
      }
    })
    
    function handleSearch() {
      // Debounced search will handle this
    }
    
    async function applyFilters() {
      const filters = {
        category: selectedCategory.value,
        brand: selectedBrand.value,
        minPrice: minPrice.value ? parseFloat(minPrice.value) : null,
        maxPrice: maxPrice.value ? parseFloat(maxPrice.value) : null
      }
      
      await storeApplyFilters(filters)
    }
    
    async function clearFilters() {
      selectedCategory.value = ''
      selectedBrand.value = ''
      minPrice.value = ''
      maxPrice.value = ''
      searchQuery.value = ''
      
      await storeClearFilters()
    }
    
    onMounted(async () => {
      await Promise.all([
        getCategories(),
        getBrands()
      ])
      
      // Apply initial filters from route
      if (route.query.category || route.query.brand || route.query.search) {
        applyFilters()
      }
    })
    
    return {
      categories,
      brands,
      pagination,
      searchQuery,
      selectedCategory,
      selectedBrand,
      minPrice,
      maxPrice,
      handleSearch,
      applyFilters,
      clearFilters
    }
  }
}
</script>