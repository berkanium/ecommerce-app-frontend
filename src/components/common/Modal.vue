<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="handleBackdropClick"
      >
        <Transition
          enter-active-class="transition-transform duration-300"
          enter-from-class="scale-95 opacity-0"
          enter-to-class="scale-100 opacity-100"
          leave-active-class="transition-transform duration-300"
          leave-from-class="scale-100 opacity-100"
          leave-to-class="scale-95 opacity-0"
        >
          <div
            v-if="isOpen"
            class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] flex flex-col"
            @click.stop
          >
            <!-- Header -->
            <div
              v-if="title || $slots.header"
              class="px-6 py-4 border-b border-gray-200 flex items-center justify-between"
            >
              <div class="flex items-center">
                <h3 class="text-lg font-semibold text-gray-900">
                  <slot name="header">{{ title }}</slot>
                </h3>
              </div>
              <button
                @click="close"
                class="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon class="h-6 w-6" />
              </button>
            </div>

            <!-- Body -->
            <div class="px-6 py-4 flex-1 overflow-y-auto">
              <slot />
            </div>

            <!-- Footer -->
            <div
              v-if="$slots.footer"
              class="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3"
            >
              <slot name="footer" />
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
import { onMounted, onUnmounted } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'

export default {
  name: 'Modal',
  components: {
    XMarkIcon
  },
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    closeOnBackdrop: {
      type: Boolean,
      default: true
    },
    closeOnEsc: {
      type: Boolean,
      default: true
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    function close() {
      emit('close')
    }
    
    function handleBackdropClick() {
      if (props.closeOnBackdrop) {
        close()
      }
    }
    
    function handleEscKey(event) {
      if (props.closeOnEsc && event.key === 'Escape') {
        close()
      }
    }
    
    onMounted(() => {
      document.addEventListener('keydown', handleEscKey)
    })
    
    onUnmounted(() => {
      document.removeEventListener('keydown', handleEscKey)
    })
    
    return {
      close,
      handleBackdropClick
    }
  }
}
</script>