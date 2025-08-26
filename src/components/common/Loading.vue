<template>
  <div class="flex items-center justify-center" :class="containerClass">
    <div class="relative">
      <!-- Spinner -->
      <div
        v-if="type === 'spinner'"
        class="animate-spin rounded-full border-4 border-gray-300"
        :class="[sizeClass, colorClass]"
      ></div>
      
   
      <div v-else-if="type === 'dots'" class="flex space-x-1">
        <div
          v-for="i in 3"
          :key="i"
          class="rounded-full animate-pulse"
          :class="[dotSizeClass, colorClass]"
          :style="{ animationDelay: `${i * 0.1}s` }"
        ></div>
      </div>
      
      <!-- Pulse -->
      <div
        v-else-if="type === 'pulse'"
        class="rounded-full animate-pulse"
        :class="[sizeClass, colorClass]"
      ></div>
      
      <!-- Loading text -->
      <div v-if="showText" class="mt-2 text-center">
        <p class="text-gray-600 text-sm">{{ text }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'Loading',
  props: {
    type: {
      type: String,
      default: 'spinner',
      validator: value => ['spinner', 'dots', 'pulse'].includes(value)
    },
    size: {
      type: String,
      default: 'md',
      validator: value => ['sm', 'md', 'lg', 'xl'].includes(value)
    },
    color: {
      type: String,
      default: 'primary',
      validator: value => ['primary', 'secondary', 'white'].includes(value)
    },
    text: {
      type: String,
      default: 'Yükleniyor...'
    },
    showText: {
      type: Boolean,
      default: false
    },
    fullscreen: {
      type: Boolean,
      default: false
    }
  },
  setup(props) {
    const containerClass = computed(() => {
      return props.fullscreen 
        ? 'fixed inset-0 bg-white bg-opacity-90 z-50' 
        : 'py-8'
    })
    
    const sizeClass = computed(() => {
      const sizes = {
        sm: 'h-4 w-4',
        md: 'h-8 w-8',
        lg: 'h-12 w-12',
        xl: 'h-16 w-16'
      }
      return sizes[props.size]
    })
    
    const dotSizeClass = computed(() => {
      const sizes = {
        sm: 'h-1 w-1',
        md: 'h-2 w-2',
        lg: 'h-3 w-3',
        xl: 'h-4 w-4'
      }
      return sizes[props.size]
    })
    
    const colorClass = computed(() => {
      const colors = {
        primary: 'border-t-primary-600',
        secondary: 'border-t-secondary-600',
        white: 'border-t-white'
      }
      
      if (props.type === 'dots' || props.type === 'pulse') {
        return {
          primary: 'bg-primary-600',
          secondary: 'bg-secondary-600',
          white: 'bg-white'
        }[props.color]
      }
      
      return colors[props.color]
    })
    
    return {
      containerClass,
      sizeClass,
      dotSizeClass,
      colorClass
    }
  }
}
</script>