<template>
  <div id="app"> 
    <nav class="navbar">
      <div class="nav-container">
        <router-link to="/" class="nav-brand">
          {{ $appName }}
        </router-link>
        
        <div class="nav-menu">
          <router-link to="/" class="nav-link">Ana Sayfa</router-link>
          <router-link to="/products" class="nav-link">Ürünler</router-link>
          <router-link to="/cart" class="nav-link">Sepet</router-link>
          <router-link to="/login" class="nav-link">Giriş</router-link>
        </div>
      </div>
    </nav>
 
    <main class="main-content">
      <router-view />
    </main>
 
    <footer class="footer">
      <p>&copy; 2024 {{ $appName }}. Tüm hakları saklıdır.</p>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  console.log('App component mounted!')
})
</script>

<style> 
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f8fafc;
  color: #1a202c;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
 
.navbar {
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 4rem;
}

.nav-brand {
  font-size: 1.5rem;
  font-weight: bold;
  color: #667eea;
  text-decoration: none;
}

.nav-menu {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: #4a5568;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #667eea;
}
 
.main-content {
  flex: 1;
  min-height: calc(100vh - 8rem);
}
 
.footer {
  background: #2d3748;
  color: white;
  text-align: center;
  padding: 2rem;
  margin-top: auto;
}
 
@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    height: auto;
    padding: 1rem;
  }
  
  .nav-menu {
    margin-top: 1rem;
    gap: 1rem;
  }
}
</style>