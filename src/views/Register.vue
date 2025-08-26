<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
    <div class="max-w-md w-full space-y-8">
      <div>
        <div class="mx-auto h-12 w-12 flex items-center justify-center">
          <img src="/logo.svg" alt="Logo" class="h-12 w-12" />
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Hesap oluşturun
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Zaten hesabınız var mı?
          <router-link
            to="/login"
            class="font-medium text-primary-600 hover:text-primary-500"
          >
            Giriş yapın
          </router-link>
        </p>
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="handleRegister">
        <div class="rounded-md shadow-sm space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label for="firstName" class="sr-only">Ad</label>
              <input
                id="firstName"
                v-model="form.firstName"
                type="text"
                autocomplete="given-name"
                required
                class="input"
                placeholder="Adınız"
              />
            </div>
            <div>
              <label for="lastName" class="sr-only">Soyad</label>
              <input
                id="lastName"
                v-model="form.lastName"
                type="text"
                autocomplete="family-name"
                required
                class="input"
                placeholder="Soyadınız"
              />
            </div>
          </div>
          
          <div>
            <label for="email" class="sr-only">E-posta</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              required
              class="input"
              placeholder="E-posta adresiniz"
            />
          </div>
          
          <div>
            <label for="password" class="sr-only">Şifre</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              autocomplete="new-password"
              required
              class="input"
              placeholder="Şifreniz (en az 6 karakter)"
            />
          </div>
          
          <div>
            <label for="confirmPassword" class="sr-only">Şifre Tekrar</label>
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              autocomplete="new-password"
              required
              class="input"
              placeholder="Şifrenizi tekrar girin"
            />
          </div>
          
          <div>
            <label for="phone" class="sr-only">Telefon</label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              autocomplete="tel"
              class="input"
              placeholder="Telefon numaranız (opsiyonel)"
            />
          </div>
        </div>

        <div>
          <div class="flex items-center">
            <input
              id="agree-terms"
              v-model="form.agreeTerms"
              type="checkbox"
              required
              class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label for="agree-terms" class="ml-2 block text-sm text-gray-900">
              <a href="#" class="text-primary-600 hover:text-primary-500">
                Kullanım koşullarını
              </a>
              kabul ediyorum
            </label>
          </div>
        </div>

        <div>
          <button
            type="submit"
            :disabled="isLoading || !isFormValid"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isLoading" class="flex items-center">
              <div class="spinner h-4 w-4 mr-2"></div>
              Hesap oluşturuluyor...
            </span>
            <span v-else>Hesap Oluştur</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { reactive, computed } from 'vue'
import { useAuth } from '@/composables/useAuth'

export default {
  name: 'Register',
  setup() {
    const { register, isLoading, error } = useAuth()
    
    const form = reactive({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      agreeTerms: false
    })
    
    const isFormValid = computed(() => {
      return form.password === form.confirmPassword && 
             form.password.length >= 6 && 
             form.agreeTerms
    })
    
    async function handleRegister() {
      if (!isFormValid.value) return
      
      try {
        await register({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          password: form.password,
          phone: form.phone
        })
      } catch (err) {
        console.error('Register error:', err)
      }
    }
    
    return {
      form,
      isLoading,
      error,
      isFormValid,
      handleRegister
    }
  }
}
</script>