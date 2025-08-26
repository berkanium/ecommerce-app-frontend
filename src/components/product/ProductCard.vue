<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <!-- Product Image -->
    <div class="relative aspect-square overflow-hidden">
      <img
        :src="primaryImage"
        :alt="product.name"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        @error="handleImageError"
      />
      
      <!-- Discount Badge -->
      <div
        v-if="product.discountPercentage > 0"
        class="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium"
      >
        -%{{ product.discountPercentage }}
      </div>
      
      <!-- Out of Stock Badge -->
      <div
        v-if="!product.inStock"
        class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <span class="text-white font-medium">Stokta Yok</span>
      </div>
      
      <!-- Quick Actions -->
      <div class="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 hover:opacity-100 transition-opacity">
        <button
          @click="addToWishlist"
          class="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
        >
          <HeartIcon class="h-5 w-5 text-gray-600" />
        </button>
        <button
          @click="quickView"
          class="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
        >
          <EyeIcon class="h-5 w-5 text-gray-600" />
        </button>
      </div>
    </div>

    <!-- Product Info -->
    <div class="p-4">
      <!-- Category -->
      <p class="text-sm text-gray-500 mb-1">{{ product.category }}</p>
      
      <!-- Name -->
      <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">
        <router-link 
          :to="{ name: 'ProductDetail', params: { id: product._id } }"
          class="hover:text-primary-600 transition-colors"
        >
          {{ product.name }}
        </router-link>
      </h3>
      
      <!-- Rating -->
      <div class="flex items-center mb-2">
        <div class="flex items-center">
          <StarIcon
            v-for="i in 5"
            :key="i"
            class="h-4 w-4"
            :class="i <= Math.floor(product.rating?.average || 0) ? 'text-yellow-400' : 'text-gray-300'"
          />
        </div>
        <span class="text-sm text-gray-500 ml-2">
          ({{ product.rating?.count || 0 }})
        </span>
      </div>
      
      <!-- Price -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center space-x-2">
          <span class="text-lg font-bold text-gray-900">
            {{ formatPrice(product.finalPrice) }}
          </span>
          <span
            v-if="product.discountPrice"
            class="text-sm text-gray-500 line-through"
          >
            {{ formatPrice(product.price) }}
          </span>
        </div>
      </div>
      
      <!-- Add to Cart Button -->
      <button
        @click="handleAddToCart"
        :disabled="!product.inStock || isAddingToCart"
        class="w-full btn btn-primary"
        :class="{ 'opacity-50 cursor-not-allowed': !product.inStock || isAddingToCart }"
      >
        <span v-if="isAddingToCart" class="flex items-center justify-center">
          <div class="spinner h-4 w-4 mr-2"></div>
          Ekleniyor...
        </span>
        <span v-else-if="product.inStock">Sepete Ekle</span>
        <span v-else>Stokta Yok</span>
      </button>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useCart } from '@/composables/useCart'
import { HeartIcon, EyeIcon, StarIcon } from '@heroicons/vue/24/outline'
import { useToast } from 'vue-toastification'

export default {
  name: 'ProductCard',
  components: {
    HeartIcon,
    EyeIcon,
    StarIcon
  },
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ['quick-view', 'add-to-wishlist'],
  setup(props, { emit }) {
    const { addToCart } = useCart()
    const toast = useToast()
    
    const isAddingToCart = ref(false)
    
    const primaryImage = computed(() => {
      return props.product.images?.[0]?.url || '/images/placeholder.jpg'
    })
    
    function formatPrice(price) {
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }).format(price)
    }
    
    function handleImageError(event) {
      event.target.src = '/images/placeholder.jpg'
    }
    
    async function handleAddToCart() {
      if (!props.product.inStock) return
      
      try {
        isAddingToCart.value = true
        await addToCart(props.product._id, 1)
      } catch (error) {
        console.error('Add to cart error:', error)
      } finally {
        isAddingToCart.value = false
      }
    }
    
    function quickView() {
      emit('quick-view', props.product)
    }
    
    function addToWishlist() {
      emit('add-to-wishlist', props.product)
      toast.info('Ürün favorilere eklendi')
    }
    
    return {
      primaryImage,
      isAddingToCart,
      formatPrice,
      handleImageError,
      handleAddToCart,
      quickView,
      addToWishlist
    }
  }
}
</script>