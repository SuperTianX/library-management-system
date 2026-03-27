<template>
  <div class="card-base p-5 group cursor-default" :style="{ animationDelay: `${delay}ms` }">
    <div class="flex items-start justify-between">
      <div class="flex-1">
        <p class="text-xs font-medium tracking-wide text-content-secondary uppercase">{{ title }}</p>
        <p class="text-2xl font-bold mt-2 text-content animate-count-up">{{ displayValue }}</p>
        <div class="flex items-center gap-1.5 mt-2">
          <span
            class="inline-flex items-center text-xs font-semibold"
            :style="{ color: trendUp ? 'hsl(var(--success))' : 'hsl(var(--danger))' }"
          >
            <svg class="w-3.5 h-3.5 mr-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path v-if="trendUp" d="M7 17l5-5 5 5"/>
              <path v-else d="M7 7l5 5 5-5"/>
            </svg>
            {{ trend }}
          </span>
          <span class="text-xs text-content-tertiary">较上月</span>
        </div>
      </div>
      <div class="stat-icon" :style="{ background: iconBg }">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :style="{ color: iconColor }">
          <path v-for="(d, i) in iconPaths" :key="i" :d="d"/>
        </svg>
      </div>
    </div>
    <!-- Mini sparkline -->
    <div class="mt-3 h-8 overflow-hidden rounded">
      <svg class="w-full h-full" :viewBox="`0 0 ${sparkline.length * 12} 32`" preserveAspectRatio="none">
        <defs>
          <linearGradient :id="`sparkGrad-${title}`" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" :stop-color="iconColor" stop-opacity="0.15"/>
            <stop offset="100%" :stop-color="iconColor" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <path :d="areaPath" :fill="`url(#sparkGrad-${title})`"/>
        <path :d="linePath" fill="none" :stroke="iconColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  value: string
  trend: string
  trendUp: boolean
  iconPaths: string[]
  iconColor: string
  iconBg: string
  sparkline: number[]
  delay?: number
}>()

const displayValue = computed(() => props.value)

const linePath = computed(() => {
  const data = props.sparkline
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  return data.map((v, i) => {
    const x = i * 12 + 6
    const y = 28 - ((v - min) / range) * 24 + 2
    return `${i === 0 ? 'M' : 'L'}${x},${y}`
  }).join(' ')
})

const areaPath = computed(() => {
  const data = props.sparkline
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = data.length * 12
  const points = data.map((v, i) => {
    const x = i * 12 + 6
    const y = 28 - ((v - min) / range) * 24 + 2
    return `${x},${y}`
  })
  return `M6,32 L${points.join(' L')} L${width - 6},32 Z`
})
</script>
