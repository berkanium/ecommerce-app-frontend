<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
   
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Sipariş Yönetimi</h1>
        <p class="text-gray-600 mt-2">Tüm siparişleri görüntüleyin ve yönetin</p>
      </div>
 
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