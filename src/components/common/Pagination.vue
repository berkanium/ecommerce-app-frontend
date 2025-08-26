<template>
  <div class="flex items-center justify-between">
    <div class="flex items-center text-sm text-gray-700">
      <span>
        Toplam <span class="font-medium">{{ totalItems }}</span> sonuçtan
        <span class="font-medium">{{ startItem }}</span> - <span class="font-medium">{{ endItem }}</span>
        arası gösteriliyor
      </span>
    </div>
    
    <div class="flex items-center space-x-2">
      <!-- Previous Button -->
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage <= 1"
        class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Önceki
      </button>
      
      <!-- Page Numbers -->
      <div class="flex">
        <button
          v-for="page in visiblePages"
          :key="page"
          @click="goToPage(page)"
          :class="[
            'px-3 py-2 text-sm font-medium border-t border-b border-gray-300',
            page === currentPage
              ? 'text-primary-600 bg-primary-50 border-primary-500'
              : 'text-gray-500 bg-white hover:bg-gray-50'
          ]"
        >
          {{ page }}
        </button>
      </div>
      
      <!-- Next Button -->
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage >= totalPages"
        class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Sonraki
      </button>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'Pagination',
  props: {
    currentPage: {
      type: Number,
      required: true
    },
    totalPages: {
      type: Number,
      required: true
    },
    totalItems: {
      type: Number,
      default: 0
    },
    itemsPerPage: {
      type: Number,
      default: 12
    }
  },
  emits: ['page-change'],
  setup(props, { emit }) {
    const startItem = computed(() => {
      return (props.currentPage - 1) * props.itemsPerPage + 1
    })
    
    const endItem = computed(() => {
      const end = props.currentPage * props.itemsPerPage
      return end > props.totalItems ? props.totalItems : end
    })
    
    const visiblePages = computed(() => {
      const pages = []
      const start = Math.max(1, props.currentPage - 2)
      const end = Math.min(props.totalPages, props.currentPage + 2)
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    })
    
    function goToPage(page) {
      if (page >= 1 && page <= props.totalPages && page !== props.currentPage) {
        emit('page-change', page)
      }
    }
    
    return {
      startItem,
      endItem,
      visiblePages,
      goToPage
    }
  }
}
</script>