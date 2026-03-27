<template>
  <div class="card-base p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-semibold text-content">借阅趋势</h3>
      <div class="flex gap-1">
        <button
          v-for="period in periods"
          :key="period.value"
          class="px-2.5 py-1 text-xs font-medium rounded-md"
          :class="activePeriod === period.value
            ? 'bg-brand-500 text-content-inverse'
            : 'text-content-tertiary hover:text-content-secondary hover:bg-surface'"
          :style="{ transition: 'var(--transition-fast)' }"
          @click="activePeriod = period.value"
        >
          {{ period.label }}
        </button>
      </div>
    </div>
    <div ref="chartRef" class="w-full h-64"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const periods = [
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
  { label: '年', value: 'year' },
]
const activePeriod = ref('month')

const dataMap: Record<string, { labels: string[]; borrow: number[]; returnData: number[] }> = {
  week: {
    labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    borrow: [32, 45, 38, 52, 48, 65, 42],
    returnData: [28, 38, 35, 45, 40, 55, 38],
  },
  month: {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    borrow: [320, 280, 350, 410, 380, 450, 520, 480, 430, 510, 560, 620],
    returnData: [290, 260, 320, 380, 350, 420, 490, 450, 400, 480, 530, 580],
  },
  year: {
    labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
    borrow: [3200, 3800, 4100, 4800, 5200, 5800],
    returnData: [3000, 3500, 3800, 4500, 4900, 5500],
  },
}

function getOption(period: string) {
  const data = dataMap[period]
  const brandColor = 'hsl(217, 91%, 60%)'
  const greenColor = 'hsl(142, 71%, 45%)'

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'hsl(0, 0%, 100%)',
      borderColor: 'hsl(214, 32%, 91%)',
      borderWidth: 1,
      textStyle: { color: 'hsl(222, 47%, 11%)', fontSize: 12 },
      axisPointer: { type: 'cross', lineStyle: { color: 'hsl(214, 32%, 91%)' } },
    },
    legend: {
      top: 0,
      right: 0,
      icon: 'circle',
      itemWidth: 8,
      itemHeight: 8,
      textStyle: { color: 'hsl(215, 16%, 47%)', fontSize: 12 },
      data: ['借出', '归还'],
    },
    grid: { top: 30, left: 12, right: 12, bottom: 0, containLabel: true },
    xAxis: {
      type: 'category',
      data: data.labels,
      axisLine: { lineStyle: { color: 'hsl(214, 20%, 95%)' } },
      axisTick: { show: false },
      axisLabel: { color: 'hsl(214, 14%, 64%)', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'hsl(214, 20%, 95%)', type: 'dashed' } },
      axisLabel: { color: 'hsl(214, 14%, 64%)', fontSize: 11 },
    },
    series: [
      {
        name: '借出',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 2.5, color: brandColor },
        itemStyle: { color: brandColor, borderWidth: 2, borderColor: 'hsl(0, 0%, 100%)' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'hsla(217, 91%, 60%, 0.15)' },
            { offset: 1, color: 'hsla(217, 91%, 60%, 0.01)' },
          ]),
        },
        data: data.borrow,
      },
      {
        name: '归还',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 2.5, color: greenColor },
        itemStyle: { color: greenColor, borderWidth: 2, borderColor: 'hsl(0, 0%, 100%)' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'hsla(142, 71%, 45%, 0.1)' },
            { offset: 1, color: 'hsla(142, 71%, 45%, 0.01)' },
          ]),
        },
        data: data.returnData,
      },
    ],
  }
}

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption(getOption(activePeriod.value))
}

watch(activePeriod, (val) => {
  chart?.setOption(getOption(val), true)
})

function handleResize() {
  chart?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chart?.dispose()
})
</script>
