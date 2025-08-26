<template>
  <div class="min-h-screen"> 
    <section class="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-20">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            En İyi Ürünler
            <span class="gradient-text">Burada</span>
          </h1>
          <p class="text-xl md:text-2xl mb-8 text-gray-100">
            Kaliteli ürünler, hızlı teslimat ve güvenli alışveriş deneyimi
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link
              to="/products"
              class="btn btn-lg bg-white text-primary-600 hover:bg-gray-100"
            >
              Ürünleri İncele
            </router-link>
            <button
              @click="scrollToFeatured"
              class="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-primary-600"
            >
              Öne Çıkan Ürünler
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TruckIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Hızlı Teslimat</h3>
            <p class="text-gray-600">Siparişlerinizi en hızlı şekilde kapınıza getiriyoruz</p>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Güvenli Alışveriş</h3>
            <p class="text-gray-600">Tüm ödemeleriniz SSL ile korunur</p>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowPathIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Kolay İade</h3>
            <p class="text-gray-600">14 gün içinde ücretsiz iade imkanı</p>
          </div>
        </div>
      </div>
    </section>
 
    <section id="featured" class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Öne Çıkan Ürünler</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            En popüler ve kaliteli ürünlerimizi keşfedin
          </p>
        </div>

        <div v-if="isLoading" class="text-center py-8">
          <Loading size="lg" :show-text="true" />
        </div>

        <div
          v-else-if="featuredProducts.length > 0"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <ProductCard
            v-for="product in featuredProducts"
            :key="product._id"
            :product="product"
          />
        </div>

        <div v-else class="text-center py-8">
          <p class="text-gray-500">Henüz öne çıkan ürün bulunmamaktadır.</p>
        </div>

        <div class="text-center mt-12">
          <router-link
            to="/products"
            class="btn btn-lg btn-primary"
          >
            Tüm Ürünleri Gör
          </router-link>
        </div>
      </div>
    </section>
 
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Kategoriler</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            İhtiyacınıza uygun kategoriyi seçin
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div
            v-for="category in categories"
            :key="category"
            class="group cursor-pointer"
            @click="goToCategory(category)"
          >
            <div class="bg-gray-100 rounded-lg p-8 text-center group-hover:bg-primary-50 transition-colors">
              <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200">
                <TagIcon class="h-8 w-8 text-primary-600" />
              </div>
              <h3 class="font-semibold text-gray-900 group-hover:text-primary-600">
                {{ category }}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
 
    <section class="py-16 bg-primary-600 text-white">
      <div class="container mx-auto px-4">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl font-bold mb-4">Haberdar Olun</h2>
          <p class="text-xl mb-8 text-primary-100">
            Yeni ürünler ve özel fırsatlardan ilk siz haberdar olun
          </p>
          <form @submit.prevent="subscribeNewsletter" class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              v-model="email"
              type="email"
              placeholder="E-posta adresiniz"
              class="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <button
              type="submit"
              class="btn bg-white text-primary-600 hover:bg-gray-100 whitespace-nowrap"
            >
              Abone Ol
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProducts } from '@/composables/useProducts'
import { useToast } from 'vue-toastification'
import ProductCard from '@/components/product/ProductCard.vue'
import Loading from '@/components/common/Loading.vue'
import {
  TruckIcon,
  ShieldCheckIcon,
  ArrowPathIcon,
  TagIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'Home',
  components: {
    ProductCard,
    Loading,
    TruckIcon,
    ShieldCheckIcon,
    ArrowPathIcon,
    TagIcon
  },
  setup() {
    const router = useRouter()
    const toast = useToast()
    const { featuredProducts, categories, isLoading, getFeaturedProducts, getCategories } = useProducts()
    
    const email = ref('')
    
    function scrollToFeatured() {
      document.getElementById('featured').scrollIntoView({ behavior: 'smooth' })
    }
    
    function goToCategory(category) {
      router.push({
        name: 'Products',
        query: { category }
      })
    }
    
    function subscribeNewsletter() {
      if (email.value) {
        // Newsletter subscription logic => tunahan'a ödev verilecek! 
        toast.success('Başarıyla abone oldunuz!')
        email.value = ''
      }
    }
    
    onMounted(async () => {
      await Promise.all([
        getFeaturedProducts(8),
        getCategories()
      ])
    })
    
    return {
      featuredProducts,
      categories,
      isLoading,
      email,
      scrollToFeatured,
      goToCategory,
      subscribeNewsletter
    }
  }
}
</script>