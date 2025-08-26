<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
 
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