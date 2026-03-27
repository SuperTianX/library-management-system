<template>
  <div class="card-base p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-semibold text-content">最近借阅记录</h3>
      <button class="text-xs font-medium text-brand-500 hover:text-brand-600" :style="{ transition: 'var(--transition-fast)' }">
        查看全部
      </button>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-border-light">
            <th class="table-header text-left pb-3 pr-4">读者</th>
            <th class="table-header text-left pb-3 pr-4">书名</th>
            <th class="table-header text-left pb-3 pr-4">借出日期</th>
            <th class="table-header text-left pb-3 pr-4">应还日期</th>
            <th class="table-header text-left pb-3">状态</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(record, index) in records"
            :key="index"
            class="border-b border-border-light last:border-0 hover:bg-surface"
            :style="{ transition: 'var(--transition-fast)' }"
          >
            <td class="py-3 pr-4">
              <div class="flex items-center gap-2.5">
                <div
                  class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
                  :style="{ background: avatarColors[index % avatarColors.length].bg, color: avatarColors[index % avatarColors.length].text }"
                >
                  {{ record.reader[0] }}
                </div>
                <span class="font-medium text-content">{{ record.reader }}</span>
              </div>
            </td>
            <td class="py-3 pr-4 text-content-secondary max-w-[180px] truncate">{{ record.book }}</td>
            <td class="py-3 pr-4 text-content-tertiary">{{ record.borrowDate }}</td>
            <td class="py-3 pr-4 text-content-tertiary">{{ record.dueDate }}</td>
            <td class="py-3">
              <span :class="statusClass(record.status)">{{ record.statusLabel }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const avatarColors = [
  { bg: 'hsl(var(--stat-blue-bg))', text: 'hsl(var(--stat-blue))' },
  { bg: 'hsl(var(--stat-green-bg))', text: 'hsl(var(--stat-green))' },
  { bg: 'hsl(var(--stat-amber-bg))', text: 'hsl(var(--stat-amber))' },
  { bg: 'hsl(var(--stat-purple-bg))', text: 'hsl(var(--stat-purple))' },
]

const records = [
  { reader: '张明辉', book: '深入理解计算机系统', borrowDate: '2026-03-20', dueDate: '2026-04-20', status: 'active', statusLabel: '借阅中' },
  { reader: '李思琪', book: '百年孤独', borrowDate: '2026-03-18', dueDate: '2026-04-18', status: 'active', statusLabel: '借阅中' },
  { reader: '王博远', book: '人类简史', borrowDate: '2026-03-15', dueDate: '2026-03-25', status: 'overdue', statusLabel: '已逾期' },
  { reader: '陈雨萱', book: 'JavaScript高级程序设计', borrowDate: '2026-03-10', dueDate: '2026-04-10', status: 'active', statusLabel: '借阅中' },
  { reader: '刘子轩', book: '三体', borrowDate: '2026-03-05', dueDate: '2026-03-25', status: 'returned', statusLabel: '已归还' },
  { reader: '赵悦宁', book: '经济学原理', borrowDate: '2026-03-01', dueDate: '2026-04-01', status: 'active', statusLabel: '借阅中' },
]

function statusClass(status: string) {
  const map: Record<string, string> = {
    active: 'badge-info',
    overdue: 'badge-danger',
    returned: 'badge-success',
  }
  return map[status] || 'badge-info'
}
</script>
