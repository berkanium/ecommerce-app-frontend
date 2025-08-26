import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import { setupGuards } from './router/guards'
import App from './App.vue' 
 
console.log("main.js loaded");
import './assets/css/main.css' 
const app = createApp(App)
 
app.use(createPinia())
 
app.use(router)
 
setupGuards(router)
 
app.use(Toast)
 

// Global properties
app.config.globalProperties.$appName = import.meta.env.VITE_APP_TITLE || 'E-Commerce App'

// Mount app
app.mount('#app')