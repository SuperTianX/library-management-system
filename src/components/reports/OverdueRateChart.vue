<template>
  <div class="card-base p-5">
    <h3 class="text-sm font-semibold text-content mb-4">逾期率趋势</h3>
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
  const dangerColor = 'hsl(0,84%,60%)'
  chart.setOption({
    tooltip: { trigger: 'axis', backgroundColor: 'hsl(0,0%,100%)', borderColor: 'hsl(214,32%,91%)', borderWidth: 1, textStyle: { color: 'hsl(222,47%,11%)', fontSize: 12 }, formatter: (params: { name: string; value: number }[]) => `${params[0].name}<br/>逾期率: <b>${params[0].value}%</b>` },
    grid: { top: 10, left: 12, right: 12, bottom: 0, containLabel: true },
    xAxis: { type: 'category', data: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'], axisLine: { lineStyle: { color: 'hsl(214,20%,95%)' } }, axisTick: { show: false }, axisLabel: { color: 'hsl(214,14%,64%)', fontSize: 11 } },
    yAxis: { type: 'value', max: 15, splitLine: { lineStyle: { color: 'hsl(214,20%,95%)', type: 'dashed' } }, axisLabel: { color: 'hsl(214,14%,64%)', fontSize: 11, formatter: '{value}%' } },
    series: [{
      type: 'line', smooth: true, symbol: 'circle', symbolSize: 6,
      lineStyle: { width: 2.5, color: dangerColor },
      itemStyle: { color: dangerColor, borderWidth: 2, borderColor: 'hsl(0,0%,100%)' },
      areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: 'hsla(0,84%,60%,0.12)' },
        { offset: 1, color: 'hsla(0,84%,60%,0.01)' },
      ]) },
      data: [8.2, 7.5, 6.8, 7.1, 6.2, 5.8, 6.5, 7.0, 5.5, 4.8, 5.2, 4.5],
    }],
  })
}

function handleResize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', handleResize) })
onUnmounted(() => { window.removeEventListener('resize', handleResize); chart?.dispose() })
</script>
