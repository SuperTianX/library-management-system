<template>
  <div class="card-base p-5">
    <h3 class="text-sm font-semibold text-content mb-4">月度借还统计</h3>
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
  chart.setOption({
    tooltip: { trigger: 'axis', backgroundColor: 'hsl(0,0%,100%)', borderColor: 'hsl(214,32%,91%)', borderWidth: 1, textStyle: { color: 'hsl(222,47%,11%)', fontSize: 12 } },
    legend: { top: 0, right: 0, icon: 'circle', itemWidth: 8, itemHeight: 8, textStyle: { color: 'hsl(215,16%,47%)', fontSize: 12 }, data: ['借出', '归还'] },
    grid: { top: 35, left: 12, right: 12, bottom: 0, containLabel: true },
    xAxis: { type: 'category', data: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'], axisLine: { lineStyle: { color: 'hsl(214,20%,95%)' } }, axisTick: { show: false }, axisLabel: { color: 'hsl(214,14%,64%)', fontSize: 11 } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: 'hsl(214,20%,95%)', type: 'dashed' } }, axisLabel: { color: 'hsl(214,14%,64%)', fontSize: 11 } },
    series: [
      { name: '借出', type: 'bar', barWidth: 14, barGap: '30%', itemStyle: { color: 'hsl(217,91%,60%)', borderRadius: [4,4,0,0] }, data: [320,280,350,410,380,450,520,480,430,510,560,620] },
      { name: '归还', type: 'bar', barWidth: 14, itemStyle: { color: 'hsl(142,71%,45%)', borderRadius: [4,4,0,0] }, data: [290,260,320,380,350,420,490,450,400,480,530,580] },
    ],
  })
}

function handleResize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', handleResize) })
onUnmounted(() => { window.removeEventListener('resize', handleResize); chart?.dispose() })
</script>
