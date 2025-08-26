 
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Admin Paneli</h1>
        <p class="text-gray-600 mt-2">Sistem özeti ve hızlı erişim</p>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Total Orders -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-lg">
              <ShoppingBagIcon class="h-8 w-8 text-blue-600" />
            </div>
            <div class="ml-4">
              <h3 class="text-sm font-medium text-gray-500">Toplam Sipariş</h3>
              <p class="text-2xl font-bold text-gray-900">{{ stats.totalOrders || 0 }}</p>
            </div>
          </div>
        </div>

        <!-- Total Revenue -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-lg">
              <CurrencyDollarIcon class="h-8 w-8 text-green-600" />
            </div>
            <div class="ml-4">
              <h3 class="text-sm font-medium text-gray-500">Toplam Gelir</h3>
              <p class="text-2xl font-bold text-gray-900">
                {{ formatPrice(stats.totalRevenue || 0) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Total Products -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="p-3 bg-purple-100 rounded-lg">
              <CubeIcon class="h-8 w-8 text-purple-600" />
            </div>
            <div class="ml-4">
              <h3 class="text-sm font-medium text-gray-500">Toplam Ürün</h3>
              <p class="text-2xl font-bold text-gray-900">{{ stats.totalProducts || 0 }}</p>
            </div>
          </div>
        </div>

        <!-- Total Users -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-lg">
              <UsersIcon class="h-8 w-8 text-yellow-600" />
            </div>
            <div class="ml-4">
              <h3 class="text-sm font-medium text-gray-500">Toplam Kullanıcı</h3>
              <p class="text-2xl font-bold text-gray-900">{{ stats.totalUsers || 0 }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Recent Orders -->
        <div class="bg-white rounded-lg shadow-md">
          <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 class="text-lg font-semibold text-gray-900">Son Siparişler</h2>
            <router-link
              to="/admin/orders"
              class="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              Tümünü Gör
            </router-link>
          </div>
          
          <div v-if="isLoading" class="p-6">
            <Loading size="md" :show-text="true" text="Siparişler yükleniyor..." />
          </div>
          
          <div v-else-if="recentOrders.length > 0" class="divide-y divide-gray-200">
            <div
              v-for="order in recentOrders"
              :key="order._id"
              class="p-6 hover:bg-gray-50 transition-colors"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-medium text-gray-900">
                    #{{ order.orderNumber }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ order.user?.firstName }} {{ order.user?.lastName }}
                  </p>
                  <p class="text-xs text-gray-400">
                    {{ formatDate(order.createdAt) }}
                  </p>
                </div>
                <div class="text-right">
                  <p class="font-semibold text-gray-900">
                    {{ formatPrice(order.total) }}
                  </p>
                  <span
                    :class="[
                      'px-2 py-1 rounded-full text-xs font-medium',
                      getStatusColor(order.status)
                    ]"
                  >
                    {{ getStatusLabel(order.status) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div v-else class="p-6 text-center text-gray-500">
            Henüz sipariş bulunmamaktadır.
          </div>
        </div>

        <!-- Order Status Distribution -->
        <div class="bg-white rounded-lg shadow-md">
          <div class="px-6 py-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-900">Sipariş Durumu Dağılımı</h2>
          </div>
          
          <div class="p-6">
            <div v-if="orderStats.length > 0" class="space-y-4">
              <div
                v-for="stat in orderStats"
                :key="stat._id"
                class="flex items-center justify-between"
              >
                <div class="flex items-center">
                  <div
                    :class="[
                      'w-3 h-3 rounded-full mr-3',
                      getStatusBgColor(stat._id)
                    ]"
                  ></div>
                  <span class="text-sm font-medium text-gray-700">
                    {{ getStatusLabel(stat._id) }}
                  </span>
                </div>
                <div class="text-right">
                  <p class="text-sm font-bold text-gray-900">{{ stat.count }}</p>
                  <p class="text-xs text-gray-500">
                    {{ formatPrice(stat.totalAmount) }}
                  </p>
                </div>
              </div>
            </div>
            
            <div v-else class="text-center text-gray-500">
              Veri bulunmamaktadır.
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white rounded-lg shadow-md">
          <div class="px-6 py-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-900">Hızlı İşlemler</h2>
          </div>
          
          <div class="p-6">
            <div class="grid grid-cols-2 gap-4">
              <router-link
                to="/admin/products"
                class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
              >
                <PlusIcon class="h-8 w-8 text-gray-400 mb-2" />
                <span class="text-sm font-medium text-gray-700">Ürün Ekle</span>
              </router-link>
              
              <router-link
                to="/admin/orders"
                class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
              >
                <ClipboardDocumentListIcon class="h-8 w-8 text-gray-400 mb-2" />
                <span class="text-sm font-medium text-gray-700">Siparişleri Yönet</span>
              </router-link>
              
              <button
                @click="exportOrders"
                class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
              >
                <DocumentArrowDownIcon class="h-8 w-8 text-gray-400 mb-2" />
                <span class="text-sm font-medium text-gray-700">Rapor İndir</span>
              </button>
              
              <button
                @click="refreshStats"
                class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
              >
                <ArrowPathIcon class="h-8 w-8 text-gray-400 mb-2" />
                <span class="text-sm font-medium text-gray-700">Yenile</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Low Stock Alert -->
        <div class="bg-white rounded-lg shadow-md">
          <div class="px-6 py-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-900">Düşük Stok Uyarısı</h2>
          </div>
          
          <div class="p-6">
            <div v-if="lowStockProducts.length > 0" class="space-y-3">
              <div
                v-for="product in lowStockProducts"
                :key="product._id"
                class="flex items-center justify-between p-3 bg-yellow-50 rounded-lg"
              >
                <div>
                  <p class="font-medium text-gray-900">{{ product.name }}</p>
                  <p class="text-sm text-gray-500">{{ product.sku }}</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-bold text-red-600">
                    {{ product.stock }} adet
                  </p>
                  <router-link
                    :to="`/admin/products?edit=${product._id}`"
                    class="text-xs text-primary-600 hover:text-primary-700"
                  >
                    Düzenle
                  </router-link>
                </div>
              </div>
            </div>
            
            <div v-else class="text-center text-gray-500">
              <CheckCircleIcon class="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p class="text-sm">Tüm ürünler yeterli stokta</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { orderService } from '@/services/orderService'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/utils/constants'
import Loading from '@/components/common/Loading.vue'
import {
  ShoppingBagIcon,
  CurrencyDollarIcon,
  CubeIcon,
  UsersIcon,
  PlusIcon,
  ClipboardDocumentListIcon,
  DocumentArrowDownIcon,
  ArrowPathIcon,
  CheckCircleIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'AdminDashboard',
  components: {
    Loading,
    ShoppingBagIcon,
    CurrencyDollarIcon,
    CubeIcon,
    UsersIcon,
    PlusIcon,
    ClipboardDocumentListIcon,
    DocumentArrowDownIcon,
    ArrowPathIcon,
    CheckCircleIcon
  },
  setup() {
    const toast = useToast()
    
    const isLoading = ref(false)
    const stats = ref({})
    const recentOrders = ref([])
    const orderStats = ref([])
    const lowStockProducts = ref([])
    
    async function fetchDashboardData() {
      try {
        isLoading.value = true
        
        // Fetch order statistics
        const orderStatsResponse = await orderService.getOrderStats()
        if (orderStatsResponse.success) {
          stats.value = orderStatsResponse.stats
          orderStats.value = orderStatsResponse.stats.byStatus
        }
        
        // Fetch recent orders
        const ordersResponse = await orderService.getAllOrders({ page: 1, limit: 5 })
        if (ordersResponse.success) {
          recentOrders.value = ordersResponse.orders
        }
        
        // Mock data for other stats (would be real API calls)
        stats.value.totalProducts = 156
        stats.value.totalUsers = 12112
        
        // Mock low stock products
        lowStockProducts.value = [
          { _id: '1', name: 'iPhone 15 Pro', sku: 'IPHONE15PRO', stock: 3 },
          { _id: '2', name: 'MacBook Air M2', sku: 'MACBOOKAIRM2', stock: 1 }
        ]
        
      } catch (error) {
        console.error('Dashboard data fetch error:', error)
        toast.error('Dashboard verileri yüklenirken hata oluştu')
      } finally {
        isLoading.value = false
      }
    }
    
    function formatPrice(price) {
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }).format(price)
    }
    
    function formatDate(date) {
      return new Intl.DateTimeFormat('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(date))
    }
    
    function getStatusLabel(status) {
      return ORDER_STATUS_LABELS[status] || status
    }
    
    function getStatusColor(status) {
      return ORDER_STATUS_COLORS[status] || 'text-gray-600 bg-gray-100'
    }
    
    function getStatusBgColor(status) {
      const colors = {
        pending: 'bg-yellow-400',
        confirmed: 'bg-blue-400',
        processing: 'bg-purple-400',
        shipped: 'bg-indigo-400',
        delivered: 'bg-green-400',
        cancelled: 'bg-red-400'
      }
      return colors[status] || 'bg-gray-400'
    }
    
    function exportOrders() {
      toast.info('Rapor indirme özelliği yakında eklenecek')
    }
    
    function refreshStats() {
      fetchDashboardData()
      toast.success('Veriler yenilendi')
    }
    
    onMounted(() => {
      fetchDashboardData()
    })
    
    return {
      isLoading,
      stats,
      recentOrders,
      orderStats,
      lowStockProducts,
      formatPrice,
      formatDate,
      getStatusLabel,
      getStatusColor,
      getStatusBgColor,
      exportOrders,
      refreshStats
    }
  }
}
</script>

<!-- frontend/src/views/admin/Products.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Ürün Yönetimi</h1>
          <p class="text-gray-600 mt-2">Ürünleri ekleyin, düzenleyin ve yönetin</p>
        </div>
        
        <button
          @click="showCreateModal = true"
          class="btn btn-primary"
        >
          <PlusIcon class="h-5 w-5 mr-2" />
          Yeni Ürün Ekle
        </button>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Arama</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Ürün adı veya SKU..."
              class="input"
              @input="applyFilters"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <select
              v-model="filters.category"
              class="input"
              @change="applyFilters"
            >
              <option value="">Tüm Kategoriler</option>
              <option v-for="category in categories" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Marka</label>
            <select
              v-model="filters.brand"
              class="input"
              @change="applyFilters"
            >
              <option value="">Tüm Markalar</option>
              <option v-for="brand in brands" :key="brand" :value="brand">
                {{ brand }}
              </option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Durum</label>
            <select
              v-model="filters.status"
              class="input"
              @change="applyFilters"
            >
              <option value="">Tümü</option>
              <option value="active">Aktif</option>
              <option value="inactive">Pasif</option>
              <option value="low-stock">Düşük Stok</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Products Table -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">
            Ürünler ({{ pagination.totalItems }})
          </h2>
        </div>
        
        <div v-if="isLoading" class="p-8">
          <Loading size="lg" :show-text="true" text="Ürünler yükleniyor..." />
        </div>
        
        <div v-else-if="products.length > 0" class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ürün
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  SKU
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kategori
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fiyat
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stok
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durum
                </th>
                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr
                v-for="product in products"
                :key="product._id"
                class="hover:bg-gray-50"
              >
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <img
                      :src="product.images?.[0]?.url || '/images/placeholder.jpg'"
                      :alt="product.name"
                      class="w-12 h-12 object-cover rounded-lg"
                    />
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">
                        {{ product.name }}
                      </div>
                      <div class="text-sm text-gray-500">
                        {{ product.brand }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ product.sku }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ product.category }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ formatPrice(product.finalPrice) }}
                  <span v-if="product.discountPrice" class="text-xs text-gray-500 line-through block">
                    {{ formatPrice(product.price) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    :class="[
                      'text-sm font-medium',
                      product.stock <= 5 ? 'text-red-600' : 
                      product.stock <= 20 ? 'text-yellow-600' : 'text-green-600'
                    ]"
                  >
                    {{ product.stock }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    :class="[
                      'px-2 py-1 rounded-full text-xs font-medium',
                      product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    ]"
                  >
                    {{ product.isActive ? 'Aktif' : 'Pasif' }}
                  </span>
                  <span
                    v-if="product.featured"
                    class="ml-2 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    Öne Çıkan
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex items-center justify-end space-x-2">
                    <button
                      @click="editProduct(product)"
                      class="text-primary-600 hover:text-primary-900"
                    >
                      <PencilIcon class="h-4 w-4" />
                    </button>
                    <button
                      @click="toggleProductStatus(product)"
                      :class="[
                        'hover:text-yellow-900',
                        product.isActive ? 'text-yellow-600' : 'text-green-600'
                      ]"
                    >
                      <EyeSlashIcon v-if="product.isActive" class="h-4 w-4" />
                      <EyeIcon v-else class="h-4 w-4" />
                    </button>
                    <button
                      @click="deleteProduct(product)"
                      class="text-red-600 hover:text-red-900"
                    >
                      <TrashIcon class="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div v-else class="p-8 text-center text-gray-500">
          Ürün bulunamadı.
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="pagination.totalPages > 1" class="mt-8">
        <Pagination
          :current-page="pagination.currentPage"
          :total-pages="pagination.totalPages"
          :total-items="pagination.totalItems"
          :items-per-page="pagination.itemsPerPage"
          @page-change="handlePageChange"
        />
      </div>
    </div>

    <!-- Create/Edit Product Modal -->
    <Modal
      :is-open="showCreateModal || showEditModal"
      :title="editingProduct ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'"
      @close="closeModal"
    >
      <form @submit.prevent="saveProduct" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Ürün Adı *</label>
            <input
              v-model="productForm.name"
              type="text"
              class="input"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Marka *</label>
            <input
              v-model="productForm.brand"
              type="text"
              class="input"
              required
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Açıklama *</label>
          <textarea
            v-model="productForm.description"
            class="input"
            rows="3"
            required
          ></textarea>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Kategori *</label>
            <input
              v-model="productForm.category"
              type="text"
              class="input"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">SKU *</label>
            <input
              v-model="productForm.sku"
              type="text"
              class="input"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Stok *</label>
            <input
              v-model.number="productForm.stock"
              type="number"
              min="0"
              class="input"
              required
            />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Fiyat (₺) *</label>
            <input
              v-model.number="productForm.price"
              type="number"
              min="0"
              step="0.01"
              class="input"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">İndirimli Fiyat (₺)</label>
            <input
              v-model.number="productForm.discountPrice"
              type="number"
              min="0"
              step="0.01"
              class="input"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Resim URL'leri</label>
          <div class="space-y-2">
            <input
              v-for="(image, index) in productForm.images"
              :key="index"
              v-model="productForm.images[index].url"
              type="url"
              class="input"
              placeholder="https://example.com/image.jpg"
            />
            <button
              type="button"
              @click="addImageField"
              class="btn btn-sm btn-outline"
            >
              Resim Ekle
            </button>
          </div>
        </div>

        <div class="flex items-center space-x-4">
          <label class="flex items-center">
            <input
              v-model="productForm.isActive"
              type="checkbox"
              class="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span class="ml-2 text-sm text-gray-700">Aktif</span>
          </label>
          
          <label class="flex items-center">
            <input
              v-model="productForm.featured"
              type="checkbox"
              class="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span class="ml-2 text-sm text-gray-700">Öne Çıkan</span>
          </label>
        </div>
      </form>

      <template #footer>
        <button
          @click="closeModal"
          class="btn btn-outline mr-3"
        >
          İptal
        </button>
        <button
          @click="saveProduct"
          :disabled="isSaving"
          class="btn btn-primary"
        >
          <span v-if="isSaving" class="flex items-center">
            <div class="spinner h-4 w-4 mr-2"></div>
            Kaydediliyor...
          </span>
          <span v-else>Kaydet</span>
        </button>
      </template>
    </Modal>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { useProducts } from '@/composables/useProducts'
import { useToast } from 'vue-toastification'
import { productService } from '@/services/productService'
import Loading from '@/components/common/Loading.vue'
import Pagination from '@/components/common/Pagination.vue'
import Modal from '@/components/common/Modal.vue'
import {
  PlusIcon,
  PencilIcon,
  EyeIcon,
  EyeSlashIcon,
  TrashIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'AdminProducts',
  components: {
    Loading,
    Pagination,
    Modal,
    PlusIcon,
    PencilIcon,
    EyeIcon,
    EyeSlashIcon,
    TrashIcon
  },
  setup() {
    const toast = useToast()
    const {
      products,
      categories,
      brands,
      pagination,
      isLoading,
      getProducts,
      getCategories,
      getBrands
    } = useProducts()
    
    const showCreateModal = ref(false)
    const showEditModal = ref(false)
    const editingProduct = ref(null)
    const isSaving = ref(false)
    
    const filters = reactive({
      search: '',
      category: '',
      brand: '',
      status: ''
    })
    
    const productForm = reactive({
      name: '',
      brand: '',
      description: '',
      category: '',
      sku: '',
      stock: 0,
      price: 0,
      discountPrice: null,
      images: [{ url: '', alt: '', isPrimary: true }],
      isActive: true,
      featured: false
    })
    
    async function applyFilters() {
      const filterParams = {}
      
      if (filters.search) filterParams.search = filters.search
      if (filters.category) filterParams.category = filters.category
      if (filters.brand) filterParams.brand = filters.brand
      if (filters.status) {
        if (filters.status === 'active') filterParams.isActive = true
        if (filters.status === 'inactive') filterParams.isActive = false
        if (filters.status === 'low-stock') filterParams.maxStock = 10
      }
      
      await getProducts(filterParams)
    }
    
    function handlePageChange(page) {
      getProducts({ page })
    }
    
    function editProduct(product) {
      editingProduct.value = product
      Object.assign(productForm, product)
      showEditModal.value = true
    }
    
    async function toggleProductStatus(product) {
      try {
        // API call to toggle status
        await productService.updateProduct(product._id, { isActive: !product.isActive })
        toast.success('Ürün durumu güncellendi')
        await getProducts()
      } catch (error) {
        console.error('Toggle product status error:', error)
        toast.error('Ürün durumu güncellenirken hata oluştu')
      }
    }
    
    async function deleteProduct(product) {
      if (confirm(`"${product.name}" ürününü silmek istediğinizden emin misiniz?`)) {
        try {
          await productService.deleteProduct(product._id)
          toast.success('Ürün silindi')
          await getProducts()
        } catch (error) {
          console.error('Delete product error:', error)
          toast.error('Ürün silinirken hata oluştu')
        }
      }
    }
    
    async function saveProduct() {
      try {
        isSaving.value = true
        
        const productData = {
          ...productForm,
          images: productForm.images.filter(img => img.url)
        }
        
        if (editingProduct.value) {
          await productService.updateProduct(editingProduct.value._id, productData)
          toast.success('Ürün güncellendi')
        } else {
          await productService.createProduct(productData)
          toast.success('Ürün oluşturuldu')
        }
        
        closeModal()
        await getProducts()
      } catch (error) {
        console.error('Save product error:', error)
        toast.error('Ürün kaydedilirken hata oluştu')
      } finally {
        isSaving.value = false
      }
    }
    
    function addImageField() {
      productForm.images.push({ url: '', alt: '', isPrimary: false })
    }
    
    function closeModal() {
      showCreateModal.value = false
      showEditModal.value = false
      editingProduct.value = null
      resetForm()
    }
    
    function resetForm() {
      Object.assign(productForm, {
        name: '',
        brand: '',
        description: '',
        category: '',
        sku: '',
        stock: 0,
        price: 0,
        discountPrice: null,
        images: [{ url: '', alt: '', isPrimary: true }],
        isActive: true,
        featured: false
      })
    }
    
    function formatPrice(price) {
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }).format(price)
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
      filters,
      showCreateModal,
      showEditModal,
      editingProduct,
      productForm,
      isSaving,
      applyFilters,
      handlePageChange,
      editProduct,
      toggleProductStatus,
      deleteProduct,
      saveProduct,
      addImageField,
      closeModal,
      formatPrice
    }
  }
}
</script>

<!-- frontend/src/views/admin/Orders.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Sipariş Yönetimi</h1>
        <p class="text-gray-600 mt-2">Tüm siparişleri görüntüleyin ve yönetin</p>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Sipariş No</label>
            <input
              v-model="filters.orderNumber"
              type="text"
              placeholder="ORD-12345..."
              class="input"
              @input="applyFilters"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Durum</label>
            <select
              v-model="filters.status"
              class="input"
              @change="applyFilters"
            >
              <option value="">Tüm Durumlar</option>
              <option value="pending">Bekliyor</option>
              <option value="confirmed">Onaylandı</option>
              <option value="processing">Hazırlanıyor</option>
              <option value="shipped">Kargoya Verildi</option>
              <option value="delivered">Teslim Edildi</option>
              <option value="cancelled">İptal Edildi</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Ödeme Durumu</label>
            <select
              v-model="filters.paymentStatus"
              class="input"
              @change="applyFilters"
            >
              <option value="">Tümü</option>
              <option value="pending">Bekliyor</option>
              <option value="completed">Tamamlandı</option>
              <option value="failed">Başarısız</option>
              <option value="refunded">İade Edildi</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Başlangıç Tarihi</label>
            <input
              v-model="filters.startDate"
              type="date"
              class="input"
              @change="applyFilters"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Bitiş Tarihi</label>
            <input
              v-model="filters.endDate"
              type="date"
              class="input"
              @change="applyFilters"
            />
          </div>
        </div>
      </div>

      <!-- Orders Table -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">
            Siparişler ({{ pagination.totalItems }})
          </h2>
          
          <div class="flex items-center space-x-2">
            <button
              @click="exportOrders"
              class="btn btn-sm btn-outline"
            >
              <DocumentArrowDownIcon class="h-4 w-4 mr-2" />
              Dışa Aktar
            </button>
            <button
              @click="refreshOrders"
              class="btn btn-sm btn-outline"
            >
              <ArrowPathIcon class="h-4 w-4 mr-2" />
              Yenile
            </button>
          </div>
        </div>
        
        <div v-if="isLoading" class="p-8">
          <Loading size="lg" :show-text="true" text="Siparişler yükleniyor..." />
        </div>
        
        <div v-else-if="orders.length > 0" class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sipariş
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Müşteri
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tarih
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Toplam
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durum
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ödeme
                </th>
                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr
                v-for="order in orders"
                :key="order._id"
                class="hover:bg-gray-50"
              >
                <td class="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div class="text-sm font-medium text-gray-900">
                      #{{ order.orderNumber }}
                    </div>
                    <div class="text-sm text-gray-500">
                      {{ order.items.length }} ürün
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div class="text-sm font-medium text-gray-900">
                      {{ order.user?.firstName }} {{ order.user?.lastName }}
                    </div>
                    <div class="text-sm text-gray-500">
                      {{ order.user?.email }}
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(order.createdAt) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {{ formatPrice(order.total) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <select
                    :value="order.status"
                    @change="updateOrderStatus(order._id, $event.target.value)"
                    :class="[
                      'text-xs font-medium border-0 rounded-full px-3 py-1 focus:ring-2 focus:ring-primary-500',
                      getStatusColor(order.status)
                    ]"
                  >
                    <option value="pending">Bekliyor</option>
                    <option value="confirmed">Onaylandı</option>
                    <option value="processing">Hazırlanıyor</option>
                    <option value="shipped">Kargoya Verildi</option>
                    <option value="delivered">Teslim Edildi</option>
                    <option value="cancelled">İptal Edildi</option>
                  </select>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    :class="[
                      'px-2 py-1 rounded-full text-xs font-medium',
                      getPaymentStatusColor(order.payment.status)
                    ]"
                  >
                    {{ getPaymentStatusLabel(order.payment.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex items-center justify-end space-x-2">
                    <router-link
                      :to="{ name: 'OrderDetail', params: { id: order._id } }"
                      class="text-primary-600 hover:text-primary-900"
                    >
                      <EyeIcon class="h-4 w-4" />
                    </router-link>
                    <button
                      @click="showOrderNoteModal(order)"
                      class="text-blue-600 hover:text-blue-900"
                    >
                      <ChatBubbleLeftEllipsisIcon class="h-4 w-4" />
                    </button>
                    <button
                      @click="printOrder(order)"
                      class="text-gray-600 hover:text-gray-900"
                    >
                      <PrinterIcon class="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div v-else class="p-8 text-center text-gray-500">
          Sipariş bulunamadı.
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="pagination.totalPages > 1" class="mt-8">
        <Pagination
          :current-page="pagination.currentPage"
          :total-pages="pagination.totalPages"
          :total-items="pagination.totalItems"
          :items-per-page="pagination.itemsPerPage"
          @page-change="handlePageChange"
        />
      </div>
    </div>

    <!-- Order Note Modal -->
    <Modal
      :is-open="showNoteModal"
      title="Sipariş Notu Ekle"
      @close="showNoteModal = false"
    >
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Not
        </label>
        <textarea
          v-model="orderNote"
          class="input"
          rows="4"
          placeholder="Sipariş hakkında not ekleyin..."
        ></textarea>
      </div>
      
      <template #footer>
        <button
          @click="showNoteModal = false"
          class="btn btn-outline mr-3"
        >
          İptal
        </button>
        <button
          @click="saveOrderNote"
          :disabled="isSavingNote"
          class="btn btn-primary"
        >
          <span v-if="isSavingNote" class="flex items-center">
            <div class="spinner h-4 w-4 mr-2"></div>
            Kaydediliyor...
          </span>
          <span v-else>Kaydet</span>
        </button>
      </template>
    </Modal>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { orderService } from '@/services/orderService'
import { ORDER_STATUS_LABELS } from '@/utils/constants'
import Loading from '@/components/common/Loading.vue'
import Pagination from '@/components/common/Pagination.vue'
import Modal from '@/components/common/Modal.vue'
import {
  DocumentArrowDownIcon,
  ArrowPathIcon,
  EyeIcon,
  ChatBubbleLeftEllipsisIcon,
  PrinterIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'AdminOrders',
  components: {
    Loading,
    Pagination,
    Modal,
    DocumentArrowDownIcon,
    ArrowPathIcon,
    EyeIcon,
    ChatBubbleLeftEllipsisIcon,
    PrinterIcon
  },
  setup() {
    const toast = useToast()
    
    const orders = ref([])
    const isLoading = ref(false)
    const pagination = ref({
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      itemsPerPage: 20
    })
    
    const showNoteModal = ref(false)
    const selectedOrder = ref(null)
    const orderNote = ref('')
    const isSavingNote = ref(false)
    
    const filters = reactive({
      orderNumber: '',
      status: '',
      paymentStatus: '',
      startDate: '',
      endDate: ''
    })
    
    async function fetchOrders(page = 1) {
      try {
        isLoading.value = true
        
        const params = {
          page,
          limit: 20,
          ...Object.fromEntries(
            Object.entries(filters).filter(([_, value]) => value !== '')
          )
        }
        
        const response = await orderService.getAllOrders(params)
        
        if (response.success) {
          orders.value = response.orders
          pagination.value = response.pagination
        }
      } catch (error) {
        console.error('Fetch orders error:', error)
        toast.error('Siparişler yüklenirken hata oluştu')
      } finally {
        isLoading.value = false
      }
    }
    
    function applyFilters() {
      fetchOrders(1)
    }
    
    function handlePageChange(page) {
      fetchOrders(page)
    }
    
    async function updateOrderStatus(orderId, newStatus) {
      try {
        await orderService.updateOrderStatus(orderId, newStatus)
        toast.success('Sipariş durumu güncellendi')
        await fetchOrders(pagination.value.currentPage)
      } catch (error) {
        console.error('Update order status error:', error)
        toast.error('Sipariş durumu güncellenirken hata oluştu')
      }
    }
    
    function showOrderNoteModal(order) {
      selectedOrder.value = order
      orderNote.value = ''
      showNoteModal.value = true
    }
    
    async function saveOrderNote() {
      if (!selectedOrder.value || !orderNote.value) return
      
      try {
        isSavingNote.value = true
        await orderService.updateOrderStatus(
          selectedOrder.value._id,
          selectedOrder.value.status,
          orderNote.value
        )
        toast.success('Not eklendi')
        showNoteModal.value = false
        await fetchOrders(pagination.value.currentPage)
      } catch (error) {
        console.error('Save order note error:', error)
        toast.error('Not kaydedilirken hata oluştu')
      } finally {
        isSavingNote.value = false
      }
    }
    
    function exportOrders() {
      toast.info('Dışa aktarma özelliği yakında eklenecek')
    }
    
    function refreshOrders() {
      fetchOrders(pagination.value.currentPage)
    }
    
    function printOrder(order) {
      toast.info('Yazdırma özelliği yakında eklenecek')
    }
    
    function formatDate(date) {
      return new Intl.DateTimeFormat('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(date))
    }
    
    function formatPrice(price) {
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }).format(price)
    }
    
    function getStatusColor(status) {
      const colors = {
        pending: 'text-yellow-800 bg-yellow-100',
        confirmed: 'text-blue-800 bg-blue-100',
        processing: 'text-purple-800 bg-purple-100',
        shipped: 'text-indigo-800 bg-indigo-100',
        delivered: 'text-green-800 bg-green-100',
        cancelled: 'text-red-800 bg-red-100'
      }
      return colors[status] || 'text-gray-800 bg-gray-100'
    }
    
    function getPaymentStatusColor(status) {
      const colors = {
        pending: 'text-yellow-800 bg-yellow-100',
        completed: 'text-green-800 bg-green-100',
        failed: 'text-red-800 bg-red-100',
        refunded: 'text-gray-800 bg-gray-100'
      }
      return colors[status] || 'text-gray-800 bg-gray-100'
    }
    
    function getPaymentStatusLabel(status) {
      const labels = {
        pending: 'Bekliyor',
        completed: 'Tamamlandı',
        failed: 'Başarısız',
        refunded: 'İade Edildi'
      }
      return labels[status] || status
    }
    
    onMounted(() => {
      fetchOrders()
    })
    
    return {
      orders,
      isLoading,
      pagination,
      filters,
      showNoteModal,
      orderNote,
      isSavingNote,
      applyFilters,
      handlePageChange,
      updateOrderStatus,
      showOrderNoteModal,
      saveOrderNote,
      exportOrders,
      refreshOrders,
      printOrder,
      formatDate,
      formatPrice,
      getStatusColor,
      getPaymentStatusColor,
      getPaymentStatusLabel
    }
  }
}
</script>