<template>
  <ModalDialog :visible="visible" :title="title" width="420px" @update:visible="emit('update:visible', $event)" @close="emit('cancel')">
    <div class="flex items-start gap-3">
      <div class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" :style="{ background: danger ? 'hsla(0, 84%, 60%, 0.1)' : 'hsl(var(--stat-amber-bg))' }">
        <svg class="w-5 h-5" :style="{ color: danger ? 'hsl(var(--danger))' : 'hsl(var(--stat-amber))' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      </div>
      <p class="text-sm text-content-secondary leading-relaxed pt-2">{{ message }}</p>
    </div>
    <template #footer>
      <button class="btn-secondary" @click="emit('cancel'); emit('update:visible', false)">取消</button>
      <button :class="danger ? 'btn-danger' : 'btn-primary'" @click="emit('confirm'); emit('update:visible', false)">{{ confirmText }}</button>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import ModalDialog from './ModalDialog.vue'

defineProps<{
  visible: boolean
  title: string
  message: string
  confirmText?: string
  danger?: boolean
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  confirm: []
  cancel: []
}>()
</script>
