<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
 
      <div v-if="isLoading" class="text-center py-16">
        <Loading size="lg" :show-text="true" text="Sipariş detayları yükleniyor..." />
      </div>
 
      <div v-else-if="order" class="max-w-4xl mx-auto">
     
        <div class="mb-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">
                Sipariş #{{ order.orderNumber }}
              </h1>
              <p class="text-gray-600 mt-2">
                {{ formatDate(order.createdAt) }} tarihinde verildi
              </p>
            </div>
            <div class="text-right">
              <span
                :class="[
                  'px-4 py-2 rounded-full text-sm font-medium',
                  getStatusColor(order.status)
                ]"
              >
                {{ getStatusLabel(order.status) }}
              </span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Order Items -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Items List -->
            <div class="bg-white rounded-lg shadow-md">
              <div class="px-6 py-4 border-b border-gray-200">
                <h2 class="text-lg font-semibold text-gray-900">
                  Sipariş İçeriği ({{ order.items.length }} ürün)
                </h2>
              </div>
              
              <div class="divide-y divide-gray-200">
                <div
                  v-for="item in order.items"
                  :key="item._id"
                  class="p-6 flex items-center space-x-4"
                >
                 
                  <img
                    :src="getProductImage(item)"
                    :alt="item.name"
                    class="w-16 h-16 object-cover rounded-lg"
                  />
                  
               
                  <div class="flex-1">
                    <h3 class="font-semibold text-gray-900 mb-1">
                      {{ item.name }}
                    </h3>
                    <p class="text-sm text-gray-500">
                      {{ formatPrice(item.price) }} x {{ item.quantity }}
                    </p>
                  </div>
                  
                 
                  <div class="text-right">
                    <p class="font-semibold text-gray-900">
                      {{ formatPrice(item.total) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            
            <div class="bg-white rounded-lg shadow-md p-6">
              <h2 class="text-lg font-semibold text-gray-900 mb-6">Sipariş Durumu</h2>
              
              <div class="space-y-4">
                <div
                  v-for="(status, index) in order.statusHistory"
                  :key="index"
                  class="flex items-center space-x-4"
                >
                  <div class="flex-shrink-0">
                    <div
                      :class="[
                        'w-3 h-3 rounded-full',
                        index === 0 ? 'bg-primary-600' : 'bg-gray-300'
                      ]"
                    ></div>
                  </div>
                  <div class="flex-1">
                    <p class="font-medium text-gray-900">
                      {{ getStatusLabel(status.status) }}
                    </p>
                    <p class="text-sm text-gray-500">
                      {{ formatDate(status.updatedAt) }}
                    </p>
                    <p v-if="status.note" class="text-sm text-gray-600 mt-1">
                      {{ status.note }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
 
            <div class="bg-white rounded-lg shadow-md p-6">
              <h2 class="text-lg font-semibold text-gray-900 mb-4">Teslimat Adresi</h2>
              <div class="text-gray-600">
                <p class="font-medium text-gray-900">
                  {{ order.shippingAddress.firstName }} {{ order.shippingAddress.lastName }}
                </p>
                <p>{{ order.shippingAddress.street }}</p>
                <p>
                  {{ order.shippingAddress.city }}, {{ order.shippingAddress.state }} {{ order.shippingAddress.zipCode }}
                </p>
                <p>{{ order.shippingAddress.country }}</p>
                <p v-if="order.shippingAddress.phone" class="mt-2">
                  Tel: {{ order.shippingAddress.phone }}
                </p>
              </div>
            </div>
          </div>
 
          <div class="lg:col-span-1">
            <div class="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 class="text-lg font-semibold text-gray-900 mb-6">Sipariş Özeti</h2>
              
              <div class="space-y-3 mb-6">
                <div class="flex justify-between text-gray-600">
                  <span>Ara Toplam:</span>
                  <span>{{ formatPrice(order.subtotal) }}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Kargo:</span>
                  <span>{{ formatPrice(order.shipping.cost) }}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>KDV:</span>
                  <span>{{ formatPrice(order.tax) }}</span>
                </div>
                <div class="border-t border-gray-200 pt-3">
                  <div class="flex justify-between text-lg font-semibold text-gray-900">
                    <span>Toplam:</span>
                    <span>{{ formatPrice(order.total) }}</span>
                  </div>
                </div>
              </div>
 
              <div class="mb-6">
                <h3 class="font-medium text-gray-900 mb-2">Ödeme Bilgileri</h3>
                <div class="text-sm text-gray-600">
                  <p>Ödeme Yöntemi: {{ getPaymentMethodLabel(order.payment.method) }}</p>
                  <p>Ödeme Durumu: 
                    <span
                      :class="[
                        'font-medium',
                        order.payment.status === 'completed' ? 'text-green-600' : 
                        order.payment.status === 'failed' ? 'text-red-600' : 'text-yellow-600'
                      ]"
                    >
                      {{ getPaymentStatusLabel(order.payment.status) }}
                    </span>
                  </p>
                  <p v-if="order.payment.paidAt">
                    Ödeme Tarihi: {{ formatDate(order.payment.paidAt) }}
                  </p>
                </div>
              </div>
 
              <div class="space-y-3">
                <button
                  v-if="canCancelOrder(order.status)"
                  @click="showCancelModal = true"
                  class="w-full btn bg-red-600 text-white hover:bg-red-700"
                >
                  Siparişi İptal Et
                </button>
                
                <router-link
                  to="/orders"
                  class="w-full btn btn-outline"
                >
                  Siparişlerime Dön
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
 
      <div v-else class="text-center py-16">
        <h1 class="text-2xl font-bold text-gray-900 mb-4">Sipariş Bulunamadı</h1>
        <p class="text-gray-600 mb-8">Aradığınız sipariş bulunamadı.</p>
        <router-link to="/orders" class="btn btn-primary">
          Siparişlerime Dön
        </router-link>
      </div>
    </div>
 
    <Modal
      :is-open="showCancelModal"
      title="Siparişi İptal Et"
      @close="showCancelModal = false"
    >
      <div class="mb-4">
        <p class="text-gray-600 mb-4">
          Bu siparişi iptal etmek istediğinizden emin misiniz?
        </p>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            İptal Nedeni (Opsiyonel)
          </label>
          <textarea
            v-model="cancelReason"
            class="input"
            rows="3"
            placeholder="İptal nedeninizi yazabilirsiniz..."
          ></textarea>
        </div>
      </div>
      
      <template #footer>
        <button
          @click="showCancelModal = false"
          class="btn btn-outline mr-3"
        >
          Vazgeç
        </button>
        <button
          @click="cancelOrder"
          :disabled="isCancelling"
          class="btn bg-red-600 text-white hover:bg-red-700"
        >
          <span v-if="isCancelling" class="flex items-center">
            <div class="spinner h-4 w-4 mr-2"></div>
            İptal Ediliyor...
          </span>
          <span v-else>Siparişi İptal Et</span>
        </button>
      </template>
    </Modal>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { orderService } from '@/services/orderService'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/utils/constants'
import Loading from '@/components/common/Loading.vue'
import Modal from '@/components/common/Modal.vue'

export default {
  name: 'OrderDetail',
  components: {
    Loading,
    Modal
  },
  setup() {
    const route = useRoute()
    const router = useRouter()
    const toast = useToast()
    
    const order = ref(null)
    const isLoading = ref(false)
    const showCancelModal = ref(false)
    const cancelReason = ref('')
    const isCancelling = ref(false)
    
    const orderId = computed(() => route.params.id)
    
    async function fetchOrder() {
      try {
        isLoading.value = true
        const response = await orderService.getOrderById(orderId.value)
        
        if (response.success) {
          order.value = response.order
        }
      } catch (error) {
        console.error('Fetch order error:', error)
        toast.error('Sipariş detayları yüklenirken hata oluştu')
      } finally {
        isLoading.value = false
      }
    }
    
    async function cancelOrder() {
      if (!order.value) return
      
      try {
        isCancelling.value = true
        await orderService.cancelOrder(order.value._id, cancelReason.value)
        
        toast.success('Sipariş başarıyla iptal edildi')
        showCancelModal.value = false
        await fetchOrder()
      } catch (error) {
        console.error('Cancel order error:', error)
        toast.error('Sipariş iptal edilirken hata oluştu')
      } finally {
        isCancelling.value = false
      }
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
    
    function getStatusLabel(status) {
      return ORDER_STATUS_LABELS[status] || status
    }
    
    function getStatusColor(status) {
      return ORDER_STATUS_COLORS[status] || 'text-gray-600 bg-gray-100'
    }
    
    function getProductImage(item) {
      return item.product?.images?.[0]?.url || '/images/placeholder.jpg'
    }
    
    function canCancelOrder(status) {
      return ['pending', 'confirmed'].includes(status)
    }
    
    function getPaymentMethodLabel(method) {
      const labels = {
        credit_card: 'Kredi Kartı', 
        bank_transfer: 'Havale/EFT',
        cash_on_delivery: 'Kapıda Ödeme'
      }
      return labels[method] || method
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
      if (orderId.value) {
        fetchOrder()
      }
    })
    
    return {
      order,
      isLoading,
      showCancelModal,
      cancelReason,
      isCancelling,
      cancelOrder,
      formatDate,
      formatPrice,
      getStatusLabel,
      getStatusColor,
      getProductImage,
      canCancelOrder,
      getPaymentMethodLabel,
      getPaymentStatusLabel
    }
  }
}
</script>