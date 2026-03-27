<template>
  <aside class="fixed left-0 top-0 bottom-0 w-60 flex flex-col z-30" :style="{ background: 'var(--gradient-sidebar)' }">
    <!-- Logo -->
    <div class="flex items-center gap-3 px-5 py-6">
      <div class="w-9 h-9 rounded-lg flex items-center justify-center" :style="{ background: 'var(--gradient-brand)' }">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: hsl(var(--content-inverse))">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
        </svg>
      </div>
      <div>
        <h1 class="text-sm font-bold text-sidebar-text-active tracking-tight">智慧图书</h1>
        <p class="text-xs text-sidebar-text opacity-60">管理系统 v2.0</p>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-3 mt-2 space-y-1">
      <div class="text-xs font-semibold uppercase tracking-wider px-4 mb-3 text-sidebar-text opacity-40">主菜单</div>
      <div
        v-for="item in mainMenu"
        :key="item.path"
        class="nav-item"
        :class="{ 'nav-item-active': isActive(item.path) }"
        @click="navigateTo(item.path)"
      >
        <component :is="item.icon" />
        <span>{{ item.label }}</span>
        <span
          v-if="item.badge"
          class="ml-auto text-xs px-1.5 py-0.5 rounded-full font-medium"
          :style="{ background: 'hsla(0, 0%, 100%, 0.15)', color: 'hsl(var(--sidebar-text-active))' }"
        >{{ item.badge }}</span>
      </div>

      <div class="text-xs font-semibold uppercase tracking-wider px-4 mb-3 mt-6 text-sidebar-text opacity-40">系统</div>
      <div
        v-for="item in systemMenu"
        :key="item.label"
        class="nav-item"
        @click="handleSystemClick(item.label)"
      >
        <component :is="item.icon" />
        <span>{{ item.label }}</span>
      </div>
    </nav>

    <!-- User Profile -->
    <div class="px-3 pb-4">
      <div class="flex items-center gap-3 px-4 py-3 rounded-lg" :style="{ background: 'hsla(0, 0%, 100%, 0.06)' }">
        <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" :style="{ background: 'var(--gradient-brand)', color: 'hsl(var(--content-inverse))' }">
          管
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-sidebar-text-active truncate">管理员</p>
          <p class="text-xs text-sidebar-text opacity-60 truncate">admin@library.cn</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { h, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const showToast = inject<(msg: string, sub: string) => void>('showToast')

function isActive(path: string) {
  return route.path === path
}

function navigateTo(path: string) {
  router.push(path)
}

function handleSystemClick(label: string) {
  showToast?.(`「${label}」`, '功能模块开发中，敬请期待')
}

function createIcon(paths: string[]) {
  return {
    render() {
      return h('svg', {
        class: 'w-[18px] h-[18px] flex-shrink-0',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }, paths.map(d => h('path', { d })))
    }
  }
}

const IconDashboard = createIcon(['M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M9 22V12h6v10'])
const IconBooks = createIcon(['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'])
const IconBorrow = createIcon(['M17 1l4 4-4 4', 'M3 11V9a4 4 0 0 1 4-4h14', 'M7 23l-4-4 4-4', 'M21 13v2a4 4 0 0 1-4 4H3'])
const IconReaders = createIcon(['M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M23 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'])
const IconStats = createIcon(['M18 20V10', 'M12 20V4', 'M6 20v-6'])
const IconSettings = createIcon(['M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z', 'M12 8v4l3 3'])
const IconHelp = createIcon(['M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z', 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3', 'M12 17h.01'])

const mainMenu = [
  { label: '仪表盘', icon: IconDashboard, path: '/' },
  { label: '图书管理', icon: IconBooks, path: '/books', badge: '1,280' },
  { label: '借阅管理', icon: IconBorrow, path: '/borrows', badge: '56' },
  { label: '读者管理', icon: IconReaders, path: '/readers' },
  { label: '数据报表', icon: IconStats, path: '/reports' },
]

const systemMenu = [
  { label: '系统设置', icon: IconSettings },
  { label: '帮助中心', icon: IconHelp },
]
</script>
