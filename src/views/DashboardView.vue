<template>
  <div class="space-y-6">
    <!-- Welcome Banner -->
    <WelcomeBanner />

    <!-- Stat Cards -->
    <div class="grid grid-cols-4 gap-5">
      <StatCard
        v-for="(stat, index) in stats"
        :key="stat.title"
        v-bind="stat"
        :delay="index * 80"
      />
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-3 gap-5">
      <div class="col-span-2">
        <BorrowTrendChart />
      </div>
      <CategoryPieChart />
    </div>

    <!-- Bottom Row -->
    <div class="grid grid-cols-3 gap-5">
      <div class="col-span-2">
        <RecentBorrowTable />
      </div>
      <div class="space-y-5">
        <PopularBooks />
        <NoticeList />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import WelcomeBanner from '@/components/WelcomeBanner.vue'
import StatCard from '@/components/StatCard.vue'
import BorrowTrendChart from '@/components/BorrowTrendChart.vue'
import CategoryPieChart from '@/components/CategoryPieChart.vue'
import RecentBorrowTable from '@/components/RecentBorrowTable.vue'
import PopularBooks from '@/components/PopularBooks.vue'
import NoticeList from '@/components/NoticeList.vue'

const stats = [
  {
    title: '总藏书量',
    value: '52,846',
    trend: '+3.2%',
    trendUp: true,
    iconPaths: ['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'],
    iconColor: 'hsl(var(--stat-blue))',
    iconBg: 'hsl(var(--stat-blue-bg))',
    sparkline: [30, 35, 33, 38, 42, 40, 45, 48, 46, 52, 55, 58],
  },
  {
    title: '借阅中',
    value: '1,284',
    trend: '+12.5%',
    trendUp: true,
    iconPaths: ['M17 1l4 4-4 4', 'M3 11V9a4 4 0 0 1 4-4h14', 'M7 23l-4-4 4-4', 'M21 13v2a4 4 0 0 1-4 4H3'],
    iconColor: 'hsl(var(--stat-green))',
    iconBg: 'hsl(var(--stat-green-bg))',
    sparkline: [80, 85, 90, 88, 95, 100, 98, 110, 105, 115, 120, 128],
  },
  {
    title: '注册读者',
    value: '8,392',
    trend: '+5.8%',
    trendUp: true,
    iconPaths: ['M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M23 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
    iconColor: 'hsl(var(--stat-amber))',
    iconBg: 'hsl(var(--stat-amber-bg))',
    sparkline: [60, 62, 65, 68, 70, 72, 74, 76, 78, 80, 82, 84],
  },
  {
    title: '今日新增',
    value: '42',
    trend: '-2.1%',
    trendUp: false,
    iconPaths: ['M12 5v14', 'M5 12h14'],
    iconColor: 'hsl(var(--stat-purple))',
    iconBg: 'hsl(var(--stat-purple-bg))',
    sparkline: [15, 20, 18, 25, 22, 30, 28, 35, 32, 38, 40, 42],
  },
]
</script>
