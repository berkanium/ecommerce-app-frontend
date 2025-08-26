<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Sepetim</h1>
      
      <div v-if="isCartEmpty" class="text-center py-16">
        <ShoppingCartIcon class="h-24 w-24 text-gray-400 mx-auto mb-6" />
        <h2 class="text-2xl font-semibold text-gray-900 mb-4">Sepetiniz Boş</h2>
        <p class="text-gray-600 mb-8">Alışverişe başlamak için ürün ekleyin</p>
        <router-link
          to="/products"
          class="btn btn-primary btn-lg"
        >
          Ürünleri İncele
        </router-link>
      </div>
      
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow-md">
            <div class="px-6 py-4 border-b border-gray-200">
              <h2 class="text-lg font-semibold text-gray-900">
                Sepetinizdeki Ürünler ({{ cartItemCount }})
              </h2>
            </div>
            
            <div class="divide-y divide-gray-200">
              <div
                v-for="item in cart.items"
                :key="item.product"
                class="p-6 flex items-center space-x-4"
              >
                <!-- Product Image -->
                <img
                  :src="item.image || '/images/placeholder.jpg'"
                  :alt="item.name"
                  class="w-20 h-20 object-cover rounded-lg"
                />
                
                <!-- Product Info -->
                <div class="flex-1">
                  <h3 class="font-semibold text-gray-900 mb-1">
                    {{ item.name }}
                  </h3>
                  <p class="text-sm text-gray-500 mb-2">
                    {{ formatPrice(item.price) }}
                  </p>
                  
                  <!-- Quantity Controls -->
                  <div class="flex items-center space-x-3">
                    <button
                      @click="decreaseQuantity(item.product)"
                      :disabled="item.quantity <= 1"
                      class="p-2 hover:bg-gray-100 rounded-full transition-colors"
                      :class="{ 'opacity-50 cursor-not-allowed': item.quantity <= 1 }"
                    >
                      <MinusIcon class="h-4 w-4" />
                    </button>
                    <span class="w-12 text-center font-medium">
                      {{ item.quantity }}
                    </span>
                    <button
                      @click="increaseQuantity(item.product)"
                      class="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <PlusIcon class="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <!-- Item Total -->
                <div class="text-right">
                  <p class="font-semibold text-gray-900">
                    {{ formatPrice(item.price * item.quantity) }}
                  </p>
                </div>
                
                <!-- Remove Button -->
                <button
                  @click="removeFromCart(item.product)"
                  class="p-2 hover:bg-red-50 rounded-full transition-colors"
                >
                  <TrashIcon class="h-5 w-5 text-red-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">
              Sipariş Özeti
            </h2>
            
            <div class="space-y-3 mb-4">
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
            
            <div class="space-y-3">
              <router-link
                to="/checkout"
                class="btn btn-primary w-full"
              >
                Sipariş Ver
              </router-link>
              <button
                @click="clearCart"
                class="btn btn-outline w-full"
              >
                Sepeti Temizle
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useCart } from '@/composables/useCart'
import {
  ShoppingCartIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'Cart',
  components: {
    ShoppingCartIcon,
    MinusIcon,
    PlusIcon,
    TrashIcon
  },
  setup() {
    const {
      cart,
      cartItemCount,
      cartTotal,
      isCartEmpty,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart
    } = useCart()
    
    const shippingCost = computed(() => {
      return cartTotal.value >= 500 ? 0 : 29.99
    })
    
    const taxAmount = computed(() => {
      return cartTotal.value * 0.20
    })
    
    const totalAmount = computed(() => {
      return cartTotal.value + shippingCost.value + taxAmount.value
    })
    
    function formatPrice(price) {
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }).format(price)
    }
    
    return {
      cart,
      cartItemCount,
      cartTotal,
      isCartEmpty,
      shippingCost,
      taxAmount,
      totalAmount,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      formatPrice
    }
  }
}
</script>