<template>
  <footer class="bg-gray-900 text-white">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <img src="/logo.svg" alt="Logo" class="h-8 w-8" />
            <span class="text-xl font-bold">E-Commerce</span>
          </div>
          <p class="text-gray-400 mb-4">
            Modern e-ticaret deneyimi için her şey burada. Kaliteli ürünler, hızlı teslimat.
          </p>
          <div class="flex space-x-4">
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <span class="sr-only">Facebook</span>
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <span class="sr-only">Instagram</span>
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.291L3.938 17.055c-.151-.225-.151-.336-.151-.448 0-.336.336-.749.749-.749.112 0 .336.037.448.151l1.357 1.184c.632.559 1.449.896 2.357.896 1.955 0 3.551-1.596 3.551-3.551S10.354 11.987 8.449 11.987c-1.955 0-3.551 1.596-3.551 3.551 0 .673.186 1.297.523 1.836l-1.182 1.182c-.448-.748-.673-1.607-.673-2.516 0-2.696 2.171-4.867 4.867-4.867s4.867 2.171 4.867 4.867-2.171 4.867-4.867 4.867z" />
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <span class="sr-only">Twitter</span>
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Hızlı Bağlantılar</h3>
          <ul class="space-y-2">
            <li>
              <router-link to="/" class="text-gray-400 hover:text-white transition-colors">
                Ana Sayfa
              </router-link>
            </li>
            <li>
              <router-link to="/products" class="text-gray-400 hover:text-white transition-colors">
                Ürünler
              </router-link>
            </li>
            <li>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                Hakkımızda
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                İletişim
              </a>
            </li>
          </ul>
        </div>

        <!-- Customer Service -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Müşteri Hizmetleri</h3>
          <ul class="space-y-2">
            <li>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                Yardım Merkezi
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                İade ve Değişim
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                Kargo Takibi
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                Sıkça Sorulan Sorular
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-lg font-semibold mb-4">İletişim</h3>
          <ul class="space-y-2 text-gray-400">
            <li class="flex items-center">
              <PhoneIcon class="h-5 w-5 mr-2" />
              <span>0850 123 45 67</span>
            </li>
            <li class="flex items-center">
              <EnvelopeIcon class="h-5 w-5 mr-2" />
              <span>info@ecommerce.com</span>
            </li>
            <li class="flex items-start">
              <MapPinIcon class="h-5 w-5 mr-2 mt-1" />
              <span>Maslak Mahallesi, İstanbul, Türkiye</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-400 text-sm">
          © 2024 E-Commerce App. Tüm hakları saklıdır.
        </p>
        <div class="flex space-x-6 mt-4 md:mt-0">
          <a href="#" class="text-gray-400 hover:text-white text-sm transition-colors">
            Gizlilik Politikası
          </a>
          <a href="#" class="text-gray-400 hover:text-white text-sm transition-colors">
            Kullanım Koşulları
          </a>
          <a href="#" class="text-gray-400 hover:text-white text-sm transition-colors">
            Çerez Politikası
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/vue/24/outline'

export default {
  name: 'Footer',
  components: {
    PhoneIcon,
    EnvelopeIcon,
    MapPinIcon
  }
}
</script>