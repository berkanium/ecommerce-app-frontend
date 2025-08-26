/**
 * Yardımcı fonksiyonlar
 * Genel amaçlı utility fonksiyonları
 */

/**
 * Para formatla 1000 -> 1.000,00 gibi
 */
export function formatPrice(price, currency = 'TRY', locale = 'tr-TR') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency
  }).format(price)
}

/**
 * Tarih formatla 10/12/2023 gibi
 */
export function formatDate(date, options = {}) {
  const defaultOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...options
  }
  
  return new Intl.DateTimeFormat('tr-TR', defaultOptions).format(new Date(date))
}

/**
 * Tarih ve saat formatla 10/12/2023 14:30 gibi
 */
export function formatDateTime(date) {
  return formatDate(date, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Sayı formatla 190000 -> 190.000 gibi
 */
export function formatNumber(number, locale = 'tr-TR') {
  return new Intl.NumberFormat(locale).format(number)
}

/**
 * Metni kısalt  
 */
export function truncateText(text, maxLength = 100, suffix = '...') {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength) + suffix
}

/**
 * URL'yi slug'a çevir ÖlçEK -> olcek
 */
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}

/**
 * Rastgele ID oluştur
 */
export function generateId(length = 8) {
  return Math.random().toString(36).substring(2, length + 2)
}

/**
 * Deep clone 
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * Debounce fonksiyonu
 */
export function debounce(func, wait, immediate = false) {
  let timeout
  
  return function executedFunction(...args) {
    const later = () => {
      timeout = null
      if (!immediate) func(...args)
    }
    
    const callNow = immediate && !timeout
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
    
    if (callNow) func(...args)
  }
}

/**
 * Throttle fonksiyonu
 */
export function throttle(func, limit) {
  let inThrottle
  
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * Dosya boyutunu formatla
 */
export function formatFileSize(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
}

/**
 * URL validasyonu HTTTPS://example.com gibi
 */
export function isValidUrl(string) {
  try {
    new URL(string)
    return true
  } catch (_) {
    return false
  }
}

/**
 * Email validasyonu
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Telefon validasyonu
 */
export function isValidPhone(phone) {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]+$/
  return phoneRegex.test(phone)
}

/**
 * Renk hex'den RGB'ye çevir
 */
export function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

/**
 * RGB'den hex'e çevir
 */
export function rgbToHex(r, g, b) {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
}

/**
 * Array'i chunk'lara böl
 */
export function chunkArray(array, size) {
  const chunks = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

/**
 * Nesne boş mu kontrol et
 */
export function isEmpty(obj) {
  return Object.keys(obj).length === 0
}

/**
 * Sayfa scroll'unu yukarıya kaydır
 */
export function scrollToTop(behavior = 'smooth') {
  window.scrollTo({
    top: 0,
    behavior
  })
}

/**
 * Elemana scroll yap
 */
export function scrollToElement(elementId, behavior = 'smooth') {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior })
  }
}

/**
 * Clipboard'a kopyala  
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy text: ', err)
    return false
  }
}