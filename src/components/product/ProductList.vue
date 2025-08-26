<template>
  <div>
    <!-- Filter Bar -->
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center space-x-4">
        <select
          v-model="selectedCategory"
          @change="applyFilters"
          class="input"
        >
          <option value="">Tüm Kategoriler</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
        
        <select
          v-model="selectedBrand"
          @change="applyFilters"
          class="input"
        >
          <option value="">Tüm Markalar</option>
          <option v-for="brand in brands" :key="brand" :value="brand">
            {{ brand }}
          </option>
        </select>
      </div>
      
      <div class="flex items-center space-x-4">
        <select
          v-model="sortBy"
          @change="applySort"
          class="input"
        >
          <option value="createdAt">En Yeni</option>
          <option value="price">Fiyat: Düşükten Yükseğe</option>
          <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
          <option value="rating">En Popüler</option>
          <option value="name">A-Z</option>
        </select>
        
        <div class="flex items-center space-x-2">
          <button
            @click="viewMode = 'grid'"
            :class="['p-2 rounded', viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-400']"
          >
            <Squares2X2Icon class="h-5 w-5" />
          </button>
          <button
            @click="viewMode = 'list'"
            :class="['p-2 rounded', viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-400']"
          >
            <Bars3Icon class="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
    
    <!-- Loading State -->
    <div v-if="isLoading" class="text-center py-8">
      <Loading size="lg" :show-text="true" />
    </div>
    
    <!-- Products Grid -->
    <div
      v-else-if="products.length > 0"
      :class="viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'"
    >
      <ProductCard
        v-for="product in products"
        :key="product._id"
        :product="product"
        @quick-view="handleQuickView"
        @add-to-wishlist="handleAddToWishlist"
      />
    </div>
    
    <!-- Empty State -->
    <div v-else class="text-center py-12">
      <div class="max-w-md mx-auto">
        <div class="mb-4">
          <MagnifyingGlassIcon class="h-12 w-12 text-gray-400 mx-auto" />
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">
          Ürün Bulunamadı
        </h3>
        <p class="text-gray-500">
          Aradığınız kriterlere uygun ürün bulunamadı. Lütfen farklı filtreler deneyin.
        </p>
      </div>
    </div>
    
    <!-- Pagination -->
    <div v-if="pagination.totalPages > 1" class="mt-8">
      <Pagination
        :current-page="pagination.currentPage"
        :total-pages="pagination.totalPages"
        @page-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useProducts } from '@/composables/useProducts'
import ProductCard from './ProductCard.vue'
import Loading from '@/components/common/Loading.vue'
import Pagination from '@/components/common/Pagination.vue'
import { Squares2X2Icon, Bars3Icon, MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

export default {
  name: 'ProductList',
  components: {
    ProductCard,
    Loading,
    Pagination,
    Squares2X2Icon,
    Bars3Icon,
    MagnifyingGlassIcon
  },
  setup() {
    const {
      products,
      categories,
      brands,
      pagination,
      isLoading,
      getProducts,
      getCategories,
      getBrands,
      applyFilters,
      changePage,
      changeSort
    } = useProducts()
    
    const selectedCategory = ref('')
    const selectedBrand = ref('')
    const sortBy = ref('createdAt')
    const viewMode = ref('grid')
    
    async function handleApplyFilters() {
      await applyFilters({
        category: selectedCategory.value,
        brand: selectedBrand.value
      })
    }
    
    async function handleApplySort() {
      const [field, order] = sortBy.value.includes('-desc') 
        ? [sortBy.value.replace('-desc', ''), 'desc']
        : sortBy.value === 'price' 
          ? ['price', 'asc']
          : [sortBy.value, 'desc']
      
      await changeSort(field, order)
    }
    
    async function handlePageChange(page) {
      await changePage(page)
    }
    
    function handleQuickView(product) {
      // Quick view modal açılacak
      console.log('Quick view:', product)
    }
    
    function handleAddToWishlist(product) {
      // Wishlist functionality
      console.log('Add to wishlist:', product)
    }
    
    onMounted(async () => {
      await Promise.all([
        getProducts(),
        getCategories(),
        getBrands()
      ])
    })
    
    return {
      products,
      categories,
      brands,
      pagination,
      isLoading,
      selectedCategory,
      selectedBrand,
      sortBy,
      viewMode,
      applyFilters: handleApplyFilters,
      applySort: handleApplySort,
      handlePageChange,
      handleQuickView,
      handleAddToWishlist
    }
  }
}
</script>