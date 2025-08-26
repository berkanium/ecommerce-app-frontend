<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-6xl mx-auto">
     
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Ödeme</h1>
          <p class="text-gray-600 mt-2">Siparişinizi tamamlayın</p>
        </div>

       
        <div v-if="isCartEmpty" class="text-center py-16">
          <ShoppingCartIcon class="h-24 w-24 text-gray-400 mx-auto mb-6" />
          <h2 class="text-2xl font-semibold text-gray-900 mb-4">Sepetiniz Boş</h2>
          <p class="text-gray-600 mb-8">Ödeme yapabilmek için sepetinizde ürün olması gerekir</p>
          <router-link
            to="/products"
            class="btn btn-primary btn-lg"
          >
            Ürünleri İncele
          </router-link>
        </div>
 
        <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
  
          <div class="lg:col-span-2">
            <form @submit.prevent="submitOrder" class="space-y-8">
            
              <div class="bg-white rounded-lg shadow-md p-6">
                <h2 class="text-xl font-semibold text-gray-900 mb-6">
                  <TruckIcon class="h-6 w-6 inline mr-2" />
                  Teslimat Adresi
                </h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Ad *</label>
                    <input
                      v-model="checkoutForm.shippingAddress.firstName"
                      type="text"
                      class="input"
                      required
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Soyad *</label>
                    <input
                      v-model="checkoutForm.shippingAddress.lastName"
                      type="text"
                      class="input"
                      required
                    />
                  </div>
                </div>

                <div class="mt-6">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Adres *</label>
                  <textarea
                    v-model="checkoutForm.shippingAddress.street"
                    class="input"
                    rows="3"
                    placeholder="Sokak, mahalle, apartman no..."
                    required
                  ></textarea>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Şehir *</label>
                    <input
                      v-model="checkoutForm.shippingAddress.city"
                      type="text"
                      class="input"
                      required
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">İlçe</label>
                    <input
                      v-model="checkoutForm.shippingAddress.state"
                      type="text"
                      class="input"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Posta Kodu *</label>
                    <input
                      v-model="checkoutForm.shippingAddress.zipCode"
                      type="text"
                      class="input"
                      required
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Ülke *</label>
                    <input
                      v-model="checkoutForm.shippingAddress.country"
                      type="text"
                      class="input"
                      value="Türkiye"
                      required
                    />
                  </div>
                </div>

                <div class="mt-6">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                  <input
                    v-model="checkoutForm.shippingAddress.phone"
                    type="tel"
                    class="input"
                    placeholder="+90 5XX XXX XX XX"
                  />
                </div>
              </div>

              <!-- Payment Method -->
              <div class="bg-white rounded-lg shadow-md p-6">
                <h2 class="text-xl font-semibold text-gray-900 mb-6">
                  <CreditCardIcon class="h-6 w-6 inline mr-2" />
                  Ödeme Yöntemi
                </h2>
                
                <div class="space-y-4">
                  <div class="flex items-center">
                    <input
                      id="credit_card"
                      v-model="checkoutForm.paymentMethod"
                      type="radio"
                      value="credit_card"
                      class="text-primary-600 focus:ring-primary-500"
                    />
                    <label for="credit_card" class="ml-3 flex items-center">
                      <CreditCardIcon class="h-5 w-5 mr-2" />
                      Kredi Kartı
                    </label>
                  </div>
                  
                  <div class="flex items-center">
                    <input
                      id="bank_transfer"
                      v-model="checkoutForm.paymentMethod"
                      type="radio"
                      value="bank_transfer"
                      class="text-primary-600 focus:ring-primary-500"
                    />
                    <label for="bank_transfer" class="ml-3 flex items-center">
                      <BanknotesIcon class="h-5 w-5 mr-2" />
                      Havale/EFT
                    </label>
                  </div>
                  
                  <div class="flex items-center">
                    <input
                      id="cash_on_delivery"
                      v-model="checkoutForm.paymentMethod"
                      type="radio"
                      value="cash_on_delivery"
                      class="text-primary-600 focus:ring-primary-500"
                    />
                    <label for="cash_on_delivery" class="ml-3 flex items-center">
                      <CurrencyDollarIcon class="h-5 w-5 mr-2" />
                      Kapıda Ödeme
                    </label>
                  </div>
                </div>
              </div>
 
              <div class="bg-white rounded-lg shadow-md p-6">
                <h2 class="text-xl font-semibold text-gray-900 mb-6">
                  <ChatBubbleLeftEllipsisIcon class="h-6 w-6 inline mr-2" />
                  Sipariş Notu (Opsiyonel)
                </h2>
                
                <textarea
                  v-model="checkoutForm.notes"
                  class="input"
                  rows="4"
                  placeholder="Siparişiniz hakkında özel talimatlarınız varsa buraya yazabilirsiniz..."
                ></textarea>
              </div>
 
              <div class="bg-white rounded-lg shadow-md p-6">
                <div class="flex items-start">
                  <input
                    id="terms"
                    v-model="acceptTerms"
                    type="checkbox"
                    class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                    required
                  />
                  <label for="terms" class="ml-3 text-sm text-gray-700">
                    <a href="#" class="text-primary-600 hover:text-primary-700 underline">
                      Kullanım koşullarını
                    </a>
                    ve
                    <a href="#" class="text-primary-600 hover:text-primary-700 underline">
                      gizlilik politikasını
                    </a>
                    okudum ve kabul ediyorum. *
                  </label>
                </div>
              </div>
            </form>
          </div>
 
          <div class="lg:col-span-1">
            <div class="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 class="text-xl font-semibold text-gray-900 mb-6">Sipariş Özeti</h2>
               
              <div class="space-y-4 mb-6">
                <div
                  v-for="item in cart.items"
                  :key="item.product"
                  class="flex items-center space-x-3"
                >
                  <img
                    :src="item.image || '/images/placeholder.jpg'"
                    :alt="item.name"
                    class="w-12 h-12 object-cover rounded-lg"
                  />
                  <div class="flex-1">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      {{ item.name }}
                    </p>
                    <p class="text-sm text-gray-500">
                      {{ item.quantity }} x {{ formatPrice(item.price) }}
                    </p>
                  </div>
                  <p class="text-sm font-medium text-gray-900">
                    {{ formatPrice(item.price * item.quantity) }}
                  </p>
                </div>
              </div>
 
              <div class="space-y-3 mb-6 pt-6 border-t border-gray-200">
                <div class="flex justify-between text-gray-600">
                  <span>Ara Toplam:</span>
                  <span>{{ formatPrice(cartTotal) }}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Kargo:</span>
                  <span>{{ formatPrice(shippingCost) }}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>KDV:</span>
                  <span>{{ formatPrice(taxAmount) }}</span>
                </div>
                <div class="border-t border-gray-200 pt-3">
                  <div class="flex justify-between text-lg font-semibold text-gray-900">
                    <span>Toplam:</span>
                    <span>{{ formatPrice(totalAmount) }}</span>
                  </div>
                </div>
              </div>
 
              <button
                @click="submitOrder"
                :disabled="!canPlaceOrder || isPlacingOrder"
                class="w-full btn btn-primary btn-lg"
              >
                <span v-if="isPlacingOrder" class="flex items-center justify-center">
                  <div class="spinner h-5 w-5 mr-2"></div>
                  Sipariş Veriliyor...
                </span>
                <span v-else>
                  Siparişi Tamamla - {{ formatPrice(totalAmount) }}
                </span>
              </button>
 
              <div class="mt-4 text-center">
                <div class="flex items-center justify-center text-sm text-gray-500">
                  <ShieldCheckIcon class="h-4 w-4 mr-1" />
                  <span>256-bit SSL ile güvenli ödeme</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'
import { useAuth } from '@/composables/useAuth'
import { useToast } from 'vue-toastification'
import { orderService } from '@/services/orderService'
import {
  ShoppingCartIcon,
  TruckIcon,
  CreditCardIcon,
  BanknotesIcon,
  CurrencyDollarIcon,
  ChatBubbleLeftEllipsisIcon,
  ShieldCheckIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'Checkout',
  components: {
    ShoppingCartIcon,
    TruckIcon,
    CreditCardIcon,
    BanknotesIcon,
    CurrencyDollarIcon,
    ChatBubbleLeftEllipsisIcon,
    ShieldCheckIcon
  },
  setup() {
    const router = useRouter()
    const toast = useToast()
    const { cart, cartTotal, isCartEmpty } = useCart()
    const { user } = useAuth()
    
    const isPlacingOrder = ref(false)
    const acceptTerms = ref(false)
    
    const checkoutForm = reactive({
      shippingAddress: {
        firstName: '',
        lastName: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'Türkiye',
        phone: ''
      },
      paymentMethod: 'credit_card',
      notes: ''
    })
    
    const shippingCost = computed(() => {
      return cartTotal.value >= 500 ? 0 : 29.99
    })
    
    const taxAmount = computed(() => {
      return cartTotal.value * 0.20
    })
    
    const totalAmount = computed(() => {
      return cartTotal.value + shippingCost.value + taxAmount.value
    })
    
    const canPlaceOrder = computed(() => {
      return !isCartEmpty.value && 
             acceptTerms.value && 
             checkoutForm.shippingAddress.firstName &&
             checkoutForm.shippingAddress.lastName &&
             checkoutForm.shippingAddress.street &&
             checkoutForm.shippingAddress.city &&
             checkoutForm.shippingAddress.zipCode &&
             checkoutForm.paymentMethod
    })
    
    async function submitOrder() {
      if (!canPlaceOrder.value) return
      
      try {
        isPlacingOrder.value = true
        
        const orderData = {
          shippingAddress: checkoutForm.shippingAddress,
          paymentMethod: checkoutForm.paymentMethod,
          notes: checkoutForm.notes
        }
        
        const response = await orderService.createOrder(orderData)
        
        if (response.success) {
          toast.success('Siparişiniz başarıyla alındı!')
          router.push({
            name: 'OrderDetail',
            params: { id: response.order._id }
          })
        }
      } catch (error) {
        console.error('Place order error:', error)
        toast.error('Sipariş verilirken hata oluştu')
      } finally {
        isPlacingOrder.value = false
      }
    }
    
    function formatPrice(price) {
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }).format(price)
    }
    
    onMounted(() => { 
      if (user.value) {
        checkoutForm.shippingAddress.firstName = user.value.firstName || ''
        checkoutForm.shippingAddress.lastName = user.value.lastName || ''
        checkoutForm.shippingAddress.phone = user.value.phone || ''
        
        if (user.value.address) {
          Object.assign(checkoutForm.shippingAddress, user.value.address)
        }
      }
    })
    
    return {
      cart,
      cartTotal,
      isCartEmpty,
      shippingCost,
      taxAmount,
      totalAmount,
      checkoutForm,
      acceptTerms,
      canPlaceOrder,
      isPlacingOrder,
      submitOrder,
      formatPrice
    }
  }
}
</script>