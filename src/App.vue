<template>
  <div class="min-h-screen bg-surface">
    <Sidebar />
    <main class="ml-60 p-6 space-y-6">
      <TopBar />
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Global Toast -->
    <Transition name="toast">
      <div
        v-if="toastVisible"
        class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-card-hover bg-surface-elevated"
        :style="{ border: '1px solid hsl(var(--border-default))' }"
      >
        <div class="w-8 h-8 rounded-lg flex items-center justify-center" :style="{ background: 'hsl(var(--stat-blue-bg))' }">
          <svg class="w-4 h-4" :style="{ color: 'hsl(var(--stat-blue))' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
            <path d="M12 8v4l3 3"/>
          </svg>
        </div>
        <div>
          <p class="text-sm font-medium text-content">{{ toastMessage }}</p>
          <p class="text-xs text-content-tertiary">{{ toastSub }}</p>
        </div>
        <button class="ml-2 text-content-tertiary hover:text-content" @click="toastVisible = false">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, provide } from 'vue'
import Sidebar from './components/Sidebar.vue'
import TopBar from './components/TopBar.vue'

const toastVisible = ref(false)
const toastMessage = ref('')
const toastSub = ref('')

function showToast(msg: string, sub: string) {
  toastMessage.value = msg
  toastSub.value = sub
  toastVisible.value = true
  setTimeout(() => { toastVisible.value = false }, 3000)
}

provide('showToast', showToast)
</script>

<style>
.page-fade-enter-active {
  transition: opacity 0.2s ease-out;
}
.page-fade-leave-active {
  transition: opacity 0.15s ease-in;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
.toast-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.toast-leave-active {
  transition: all 0.2s ease-in;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.98);
}
</style>
