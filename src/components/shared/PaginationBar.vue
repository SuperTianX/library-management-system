<template>
  <div class="flex items-center justify-between pt-4">
    <p class="text-xs text-content-tertiary">
      共 <span class="font-medium text-content-secondary">{{ total }}</span> 条记录
    </p>
    <div class="flex items-center gap-1">
      <!-- Prev -->
      <button
        class="w-8 h-8 rounded-lg flex items-center justify-center text-content-tertiary hover:text-content hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed"
        :style="{ transition: 'var(--transition-fast)' }"
        :disabled="currentPage <= 1"
        @click="emit('update:currentPage', currentPage - 1)"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
      </button>

      <!-- Page Numbers -->
      <template v-for="page in displayPages" :key="page">
        <span v-if="page === '...'" class="w-8 h-8 flex items-center justify-center text-xs text-content-tertiary">...</span>
        <button
          v-else
          class="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium"
          :class="page === currentPage
            ? 'bg-brand-500 text-content-inverse'
            : 'text-content-secondary hover:bg-surface hover:text-content'"
          :style="{ transition: 'var(--transition-fast)' }"
          @click="emit('update:currentPage', page as number)"
        >
          {{ page }}
        </button>
      </template>

      <!-- Next -->
      <button
        class="w-8 h-8 rounded-lg flex items-center justify-center text-content-tertiary hover:text-content hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed"
        :style="{ transition: 'var(--transition-fast)' }"
        :disabled="currentPage >= totalPages"
        @click="emit('update:currentPage', currentPage + 1)"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  currentPage: number
  totalPages: number
  total: number
}>()

const emit = defineEmits<{
  'update:currentPage': [page: number]
}>()

const displayPages = computed(() => {
  const pages: (number | string)[] = []
  const tp = props.totalPages
  const cp = props.currentPage

  if (tp <= 7) {
    for (let i = 1; i <= tp; i++) pages.push(i)
  } else {
    pages.push(1)
    if (cp > 3) pages.push('...')
    const start = Math.max(2, cp - 1)
    const end = Math.min(tp - 1, cp + 1)
    for (let i = start; i <= end; i++) pages.push(i)
    if (cp < tp - 2) pages.push('...')
    pages.push(tp)
  }
  return pages
})
</script>
