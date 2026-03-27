<template>
  <div class="card-base p-5">
    <h3 class="text-sm font-semibold text-content mb-4">图书分类分布</h3>
    <div ref="chartRef" class="w-full h-56"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const categoryData = [
  { value: 380, name: '文学小说' },
  { value: 260, name: '科技工程' },
  { value: 200, name: '历史人文' },
  { value: 180, name: '经济管理' },
  { value: 150, name: '教育教材' },
  { value: 110, name: '艺术设计' },
]

const colors = [
  'hsl(217, 91%, 60%)',
  'hsl(142, 71%, 45%)',
  'hsl(38, 92%, 50%)',
  'hsl(262, 83%, 58%)',
  'hsl(340, 82%, 52%)',
  'hsl(190, 80%, 50%)',
]

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption({
    tooltip: {
      trigger: 'item',
      backgroundColor: 'hsl(0, 0%, 100%)',
      borderColor: 'hsl(214, 32%, 91%)',
      borderWidth: 1,
      textStyle: { color: 'hsl(222, 47%, 11%)', fontSize: 12 },
      formatter: '{b}: {c}册 ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: 8,
      top: 'center',
      icon: 'circle',
      itemWidth: 8,
      itemHeight: 8,
      itemGap: 12,
      textStyle: { color: 'hsl(215, 16%, 47%)', fontSize: 11 },
    },
    color: colors,
    series: [
      {
        type: 'pie',
        radius: ['50%', '75%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 6,
          borderColor: 'hsl(0, 0%, 100%)',
          borderWidth: 2,
        },
        label: { show: false },
        emphasis: {
          label: { show: false },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.15)',
          },
        },
        data: categoryData,
      },
    ],
  })
}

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
