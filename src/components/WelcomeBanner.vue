<template>
  <div class="card-base overflow-hidden relative">
    <div class="absolute inset-0 opacity-20">
      <img src="/images/library-hero.png" alt="图书馆" class="w-full h-full object-cover" loading="lazy"/>
    </div>
    <div class="relative p-5" :style="{ background: 'linear-gradient(135deg, hsla(217, 91%, 60%, 0.92), hsla(224, 76%, 48%, 0.92))' }">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-base font-bold text-content-inverse">智慧图书管理系统</h3>
          <p class="text-sm mt-1 opacity-80 text-content-inverse">让图书管理更高效、更智能</p>
        </div>
        <div class="flex gap-2">
          <button
            v-for="action in quickActions"
            :key="action.label"
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-content-inverse"
            :style="{ background: 'hsla(0, 0%, 100%, 0.15)', backdropFilter: 'blur(4px)', transition: 'var(--transition-fast)' }"
            @click="handleAction(action.label)"
            @mouseenter="($event.target as HTMLElement).style.background = 'hsla(0, 0%, 100%, 0.25)'"
            @mouseleave="($event.target as HTMLElement).style.background = 'hsla(0, 0%, 100%, 0.15)'"
          >
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path v-for="(d, i) in action.iconPaths" :key="i" :d="d"/>
            </svg>
            {{ action.label }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const quickActions = [
  { label: '新增图书', iconPaths: ['M12 5v14', 'M5 12h14'] },
  { label: '借阅登记', iconPaths: ['M17 1l4 4-4 4', 'M3 11V9a4 4 0 0 1 4-4h14'] },
  { label: '读者注册', iconPaths: ['M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', 'M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M20 8v6', 'M23 11h-6'] },
]

function handleAction(label: string) {
  alert(`功能模块「${label}」即将开放，敬请期待！`)
}
</script>
