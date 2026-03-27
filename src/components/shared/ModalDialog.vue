<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="modal-overlay" @click.self="close">
        <div
          class="bg-surface-elevated rounded-xl shadow-card-hover overflow-hidden"
          :style="{ width, maxHeight: '90vh', border: '1px solid hsl(var(--border-light))' }"
        >
          <!-- Header -->
          <div class="flex items-center justify-between px-6 py-4" :style="{ borderBottom: '1px solid hsl(var(--border-light))' }">
            <h3 class="text-base font-semibold text-content">{{ title }}</h3>
            <button class="text-content-tertiary hover:text-content" :style="{ transition: 'var(--transition-fast)' }" @click="close">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <!-- Body -->
          <div class="px-6 py-4 overflow-y-auto" :style="{ maxHeight: 'calc(90vh - 130px)' }">
            <slot />
          </div>
          <!-- Footer -->
          <div v-if="$slots.footer" class="flex items-center justify-end gap-2 px-6 py-4" :style="{ borderTop: '1px solid hsl(var(--border-light))' }">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { watch, onUnmounted } from 'vue'

const props = defineProps<{
  visible: boolean
  title: string
  width?: string
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  close: []
}>()

function close() {
  emit('update:visible', false)
  emit('close')
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

watch(() => props.visible, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeydown)
  } else {
    document.body.style.overflow = ''
    document.removeEventListener('keydown', onKeydown)
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', onKeydown)
})
</script>

<style>
.modal-enter-active {
  transition: opacity 0.2s ease-out;
}
.modal-enter-active > div {
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.modal-leave-active {
  transition: opacity 0.15s ease-in;
}
.modal-leave-active > div {
  transition: transform 0.15s ease-in;
}
.modal-enter-from {
  opacity: 0;
}
.modal-enter-from > div {
  transform: scale(0.95) translateY(10px);
}
.modal-leave-to {
  opacity: 0;
}
.modal-leave-to > div {
  transform: scale(0.98);
}
</style>
