<template>
  <div class="card-base p-5">
    <h3 class="text-sm font-semibold text-content mb-4">读者增长趋势</h3>
    <div ref="chartRef" class="w-full h-72"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  const brandColor = 'hsl(217,91%,60%)'
  chart.setOption({
    tooltip: { trigger: 'axis', backgroundColor: 'hsl(0,0%,100%)', borderColor: 'hsl(214,32%,91%)', borderWidth: 1, textStyle: { color: 'hsl(222,47%,11%)', fontSize: 12 } },
    grid: { top: 10, left: 12, right: 12, bottom: 0, containLabel: true },
    xAxis: { type: 'category', data: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'], axisLine: { lineStyle: { color: 'hsl(214,20%,95%)' } }, axisTick: { show: false }, axisLabel: { color: 'hsl(214,14%,64%)', fontSize: 11 } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: 'hsl(214,20%,95%)', type: 'dashed' } }, axisLabel: { color: 'hsl(214,14%,64%)', fontSize: 11 } },
    series: [{
      type: 'line', smooth: true, symbol: 'circle', symbolSize: 6,
      lineStyle: { width: 2.5, color: brandColor },
      itemStyle: { color: brandColor, borderWidth: 2, borderColor: 'hsl(0,0%,100%)' },
      areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: 'hsla(217,91%,60%,0.2)' },
        { offset: 1, color: 'hsla(217,91%,60%,0.01)' },
      ]) },
      data: [5200, 5450, 5680, 5920, 6180, 6400, 6650, 6890, 7150, 7480, 7800, 8392],
    }],
  })
}

function handleResize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', handleResize) })
onUnmounted(() => { window.removeEventListener('resize', handleResize); chart?.dispose() })
</script>
