<template>
  <div class="card-base p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-semibold text-content">热门图书排行</h3>
      <button class="text-xs font-medium text-brand-500 hover:text-brand-600" :style="{ transition: 'var(--transition-fast)' }">
        完整榜单
      </button>
    </div>
    <div class="space-y-3">
      <div
        v-for="(book, index) in books"
        :key="index"
        class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-surface cursor-default group"
        :style="{ transition: 'var(--transition-fast)' }"
      >
        <!-- Rank -->
        <div
          class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
          :style="index < 3
            ? { background: rankGradients[index], color: 'hsl(var(--content-inverse))' }
            : { background: 'hsl(var(--surface))', color: 'hsl(var(--content-tertiary))' }"
        >
          {{ index + 1 }}
        </div>
        <!-- Book info -->
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-content truncate">{{ book.title }}</p>
          <p class="text-xs text-content-tertiary mt-0.5">{{ book.author }}</p>
        </div>
        <!-- Borrow count -->
        <div class="text-right flex-shrink-0">
          <p class="text-sm font-semibold text-content">{{ book.count }}</p>
          <p class="text-xs text-content-tertiary">次借阅</p>
        </div>
        <!-- Progress bar -->
        <div class="w-16 h-1.5 rounded-full flex-shrink-0 overflow-hidden" :style="{ background: 'hsl(var(--surface))' }">
          <div
            class="h-full rounded-full"
            :style="{
              width: `${(book.count / maxCount) * 100}%`,
              background: index < 3 ? rankGradients[index] : 'hsl(var(--content-tertiary))',
              transition: 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const rankGradients = [
  'var(--gradient-stat-blue)',
  'var(--gradient-stat-green)',
  'var(--gradient-stat-amber)',
]

const books = [
  { title: '三体', author: '刘慈欣', count: 186 },
  { title: '深入理解计算机系统', author: 'Randal E. Bryant', count: 152 },
  { title: '百年孤独', author: '加西亚·马尔克斯', count: 138 },
  { title: '人类简史', author: '尤瓦尔·赫拉利', count: 124 },
  { title: '活着', author: '余华', count: 112 },
  { title: 'JavaScript高级程序设计', author: 'Matt Frisbie', count: 98 },
  { title: '经济学原理', author: 'N. 格里高利·曼昆', count: 87 },
]

const maxCount = computed(() => Math.max(...books.map(b => b.count)))
</script>
