<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black bg-opacity-50 z-50"
        @click="closeDrawer"
      />
    </Transition>

    <!-- Drawer -->
    <Transition
      enter-active-class="transition-transform duration-300"
      enter-from-class="translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition-transform duration-300"
      leave-from-class="translate-x-0"
      leave-to-class="translate-x-full"
    >
      <div
        v-if="isOpen"
        class="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 flex flex-col"
      >
        <!-- Header -->
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">
            Sepetim ({{ cartItemCount }})
          </h2>
          <button
            @click="closeDrawer"
            class="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <XMarkIcon class="h-6 w-6 text-gray-600" />
          </button>
        </div>

        <!-- Cart Items -->
        <div class="flex-1 overflow-y-auto">
          <div v-if="isCartEmpty" class="p-6 text-center">
            <ShoppingCartIcon class="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 class="text-lg font-medium text-gray-900 mb-2">
              Sepetiniz Boş
            </h3>
            <p class="text-gray-500 mb-4">
              Alışverişe başlamak için ürün ekleyin
            </p>
            <router-link
              to="/products"
              class="btn btn-primary"
              @click="closeDrawer"
            >
              Ürünleri İncele
            </router-link>
          </div>

          <div v-else class="p-6">
            <div
              v-for="item in cart.items"
              :key="item.product"
              class="flex items-center space-x-4 mb-6 last:mb-0"
            >
              <!-- Product Image -->
              <img
                :src="item.image || '/images/placeholder.jpg'"
                :alt="item.name"
                class="w-16 h-16 object-cover rounded-lg"
              />

              <!-- Product Info -->
              <div class="flex-1">
                <h3 class="font-medium text-gray-900 mb-1">
                  {{ item.name }}
                </h3>
                <p class="text-sm text-gray-500 mb-2">
                  {{ formatPrice(item.price) }}
                </p>

                <!-- Quantity Controls -->
                <div class="flex items-center space-x-2">
                  <button
                    @click="decreaseQuantity(item.product)"
                    :disabled="item.quantity <= 1"
                    class="p-1 hover:bg-gray-100 rounded-full transition-colors"
                    :class="{ 'opacity-50 cursor-not-allowed': item.quantity <= 1 }"
                  >
                    <MinusIcon class="h-4 w-4" />
                  </button>
                  <span class="w-8 text-center font-medium">
                    {{ item.quantity }}
                  </span>
                  <button
                    @click="increaseQuantity(item.product)"
                    class="p-1 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <PlusIcon class="h-4 w-4" />
                  </button>
                </div>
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

        <!-- Footer -->
        <div v-if="!isCartEmpty" class="border-t border-gray-200 p-6">
          <!-- Total -->
          <div class="flex items-center justify-between mb-4">
            <span class="text-lg font-medium text-gray-900">Toplam:</span>
            <span class="text-xl font-bold text-gray-900">
              {{ formatPrice(cartTotal) }}
            </span>
          </div>

          <!-- Actions -->
          <div class="space-y-3">
            <router-link
              to="/cart"
              class="btn btn-outline w-full"
              @click="closeDrawer"
            >
              Sepeti Görüntüle
            </router-link>
            <router-link
              to="/checkout"
              class="btn btn-primary w-full"
              @click="closeDrawer"
            >
              Sipariş Ver
            </router-link>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
import { computed } from 'vue'
import { useCart } from '../../composables/useCart'
import {
  XMarkIcon,
  ShoppingCartIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'CartDrawer',
  components: {
    XMarkIcon,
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
      isDrawerOpen,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      closeDrawer
    } = useCart()
    
    const isOpen = computed(() => isDrawerOpen.value)
    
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
      isOpen,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      closeDrawer,
      formatPrice
    }
  }
}
</script>