<template>
  <div class="space-y-5">
    <!-- Toolbar -->
    <div class="card-base p-4 flex items-center justify-between">
      <div class="flex items-center gap-2 text-sm text-content-secondary">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span>统计周期：<span class="font-medium text-content">2026年1月 — 2026年3月</span></span>
      </div>
      <button class="btn-secondary" @click="handleExport">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        导出报表
      </button>
    </div>

    <!-- Row 1: Monthly bar + Category pie -->
    <div class="grid grid-cols-3 gap-5">
      <div class="col-span-2">
        <MonthlyBorrowChart />
      </div>
      <CategoryBorrowPie />
    </div>

    <!-- Row 2: Reader growth + Overdue rate -->
    <div class="grid grid-cols-3 gap-5">
      <div class="col-span-2">
        <ReaderGrowthChart />
      </div>
      <OverdueRateChart />
    </div>

    <!-- Row 3: Top borrowers (full width) -->
    <TopBorrowersChart />
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import MonthlyBorrowChart from '@/components/reports/MonthlyBorrowChart.vue'
import CategoryBorrowPie from '@/components/reports/CategoryBorrowPie.vue'
import ReaderGrowthChart from '@/components/reports/ReaderGrowthChart.vue'
import OverdueRateChart from '@/components/reports/OverdueRateChart.vue'
import TopBorrowersChart from '@/components/reports/TopBorrowersChart.vue'

const showToast = inject<(msg: string, sub: string) => void>('showToast')

function handleExport() {
  showToast?.('导出功能开发中', '报表导出功能即将上线，敬请期待')
}
</script>
