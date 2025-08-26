/**
 * Uygulama sabitleri
 * Merkezi sabitler ve konfigürasyon
 */

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/account/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/me'
  },
  PRODUCTS: {
    LIST: '/products',
    DETAIL: '/products/:id',
    CATEGORIES: '/products/categories',
    BRANDS: '/products/brands',
    FEATURED: '/products/featured'
  },
  CART: {
    GET: '/cart',
    ADD: '/cart/add',
    UPDATE: '/cart/update',
    REMOVE: '/cart/remove/:id',
    CLEAR: '/cart/clear'
  },
  ORDERS: {
    LIST: '/orders',
    CREATE: '/orders',
    DETAIL: '/orders/:id',
    CANCEL: '/orders/:id/cancel'
  }
}

// Local storage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER_DATA: 'userData',
  CART_DATA: 'cartData',
  SESSION_ID: 'sessionId'
}

// Sipariş durumları
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
}

// Sipariş durumu etiketleri
export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: 'Bekliyor',
  [ORDER_STATUS.CONFIRMED]: 'Onaylandı',
  [ORDER_STATUS.PROCESSING]: 'Hazırlanıyor',
  [ORDER_STATUS.SHIPPED]: 'Kargoya Verildi',
  [ORDER_STATUS.DELIVERED]: 'Teslim Edildi',
  [ORDER_STATUS.CANCELLED]: 'İptal Edildi'
}

// Sipariş durumu renkleri
export const ORDER_STATUS_COLORS = {
  [ORDER_STATUS.PENDING]: 'text-yellow-600 bg-yellow-100',
  [ORDER_STATUS.CONFIRMED]: 'text-blue-600 bg-blue-100',
  [ORDER_STATUS.PROCESSING]: 'text-purple-600 bg-purple-100',
  [ORDER_STATUS.SHIPPED]: 'text-indigo-600 bg-indigo-100',
  [ORDER_STATUS.DELIVERED]: 'text-green-600 bg-green-100',
  [ORDER_STATUS.CANCELLED]: 'text-red-600 bg-red-100'
}

// Pagination ayarları
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  DEFAULT_PRODUCT_LIMIT: 12,
  DEFAULT_ORDER_LIMIT: 10
}

// Validation rules
export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[\+]?[\d\s\-\(\)]+$/,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50
}

// Image ayarları
export const IMAGE_CONFIG = {
  PLACEHOLDER: 'https://placehold.co/200x200',
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp']
}

// Toast mesaj ayarları
export const TOAST_CONFIG = {
  DURATION: 2000,
  POSITION: 'top-right'
}

// Debounce delay
export const DEBOUNCE_DELAY = 100

// Cache süreleri (milliseconds)
export const CACHE_DURATION = {
  SHORT: 5 * 60 * 1000,    // 5 dakika
  MEDIUM: 15 * 60 * 1000,  // 15 dakika
  LONG: 60 * 60 * 1000,     // 1 saat
  ULTRA: 24 * 60 * 60 * 1000 // 24 saat
}