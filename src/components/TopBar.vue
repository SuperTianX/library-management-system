<template>
  <header class="flex items-center justify-between">
    <div>
      <h2 class="text-xl font-bold text-content">{{ title }}</h2>
      <p class="text-sm text-content-tertiary mt-0.5">{{ subtitle }}</p>
    </div>
    <div class="flex items-center gap-3">
      <!-- Search -->
      <div class="relative">
        <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-content-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
        <input
          type="text"
          placeholder="搜索图书、读者..."
          class="pl-9 pr-4 py-2 text-sm rounded-lg bg-surface-elevated text-content placeholder-content-tertiary focus:outline-none focus:ring-2 focus:ring-brand-500/30 w-64"
          :style="{ border: '1px solid hsl(var(--border-default))' }"
        />
      </div>
      <!-- Notifications -->
      <button
        class="relative w-9 h-9 rounded-lg flex items-center justify-center bg-surface-elevated text-content-secondary hover:text-content"
        :style="{ border: '1px solid hsl(var(--border-default))', transition: 'var(--transition-fast)' }"
      >
        <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center" :style="{ background: 'hsl(var(--danger))', color: 'hsl(var(--content-inverse))' }">3</span>
      </button>
      <!-- Date -->
      <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-elevated text-sm text-content-secondary" :style="{ border: '1px solid hsl(var(--border-default))' }">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span>{{ today }}</span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const title = computed(() => (route.meta.title as string) || '仪表盘')
const subtitle = computed(() => (route.meta.subtitle as string) || '')

const today = new Date().toLocaleDateString('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
})
</script>
