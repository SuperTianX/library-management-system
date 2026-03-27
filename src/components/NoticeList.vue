<template>
  <div class="card-base p-5">
    <h3 class="text-sm font-semibold text-content mb-4">系统通知</h3>
    <div class="space-y-3">
      <div
        v-for="(notice, index) in notices"
        :key="index"
        class="flex items-start gap-3 p-3 rounded-lg hover:bg-surface cursor-default"
        :style="{ transition: 'var(--transition-fast)' }"
      >
        <div
          class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          :style="{ background: notice.iconBg }"
        >
          <svg class="w-4 h-4" :style="{ color: notice.iconColor }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path v-for="(d, i) in notice.iconPaths" :key="i" :d="d"/>
          </svg>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-content">{{ notice.title }}</p>
          <p class="text-xs text-content-tertiary mt-0.5">{{ notice.time }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const notices = [
  {
    title: '3本图书已逾期未还，请及时提醒读者',
    time: '10分钟前',
    iconPaths: ['M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', 'M12 9v4', 'M12 17h.01'],
    iconBg: 'hsl(var(--stat-amber-bg))',
    iconColor: 'hsl(var(--stat-amber))',
  },
  {
    title: '新到图书42册已完成编目入库',
    time: '1小时前',
    iconPaths: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4L12 14.01l-3-3'],
    iconBg: 'hsl(var(--stat-green-bg))',
    iconColor: 'hsl(var(--stat-green))',
  },
  {
    title: '系统将于今晚22:00进行例行维护',
    time: '3小时前',
    iconPaths: ['M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z', 'M12 8v4l3 3'],
    iconBg: 'hsl(var(--stat-blue-bg))',
    iconColor: 'hsl(var(--stat-blue))',
  },
  {
    title: '本月读者满意度调查已发布',
    time: '昨天',
    iconPaths: ['M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', 'M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M20 8v6', 'M23 11h-6'],
    iconBg: 'hsl(var(--stat-purple-bg))',
    iconColor: 'hsl(var(--stat-purple))',
  },
]
</script>
