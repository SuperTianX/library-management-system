<template>
  <div class="card-base p-5">
    <h3 class="text-sm font-semibold text-content mb-4">借阅排行榜</h3>
    <div ref="chartRef" class="w-full h-80"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const borrowers = [
  { name: '刘子轩', count: 35 },
  { name: '张明辉', count: 28 },
  { name: '王博远', count: 22 },
  { name: '孙浩然', count: 18 },
  { name: '李思琪', count: 15 },
  { name: '陈雨萱', count: 12 },
  { name: '吴天磊', count: 10 },
  { name: '赵悦宁', count: 8 },
  { name: '郑雅文', count: 6 },
  { name: '黄文博', count: 3 },
].reverse()

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, backgroundColor: 'hsl(0,0%,100%)', borderColor: 'hsl(214,32%,91%)', borderWidth: 1, textStyle: { color: 'hsl(222,47%,11%)', fontSize: 12 } },
    grid: { top: 5, left: 12, right: 30, bottom: 0, containLabel: true },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: 'hsl(214,20%,95%)', type: 'dashed' } }, axisLabel: { color: 'hsl(214,14%,64%)', fontSize: 11 } },
    yAxis: { type: 'category', data: borrowers.map(b => b.name), axisLine: { show: false }, axisTick: { show: false }, axisLabel: { color: 'hsl(215,16%,47%)', fontSize: 12 } },
    series: [{
      type: 'bar', barWidth: 16,
      itemStyle: {
        borderRadius: [0, 4, 4, 0],
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: 'hsl(217,91%,60%)' },
          { offset: 1, color: 'hsl(213,94%,68%)' },
        ]),
      },
      label: { show: true, position: 'right', color: 'hsl(215,16%,47%)', fontSize: 11, formatter: '{c}次' },
      data: borrowers.map(b => b.count),
    }],
  })
}

function handleResize() { chart?.resize() }
onMounted(() => { initChart(); window.addEventListener('resize', handleResize) })
onUnmounted(() => { window.removeEventListener('resize', handleResize); chart?.dispose() })
</script>
