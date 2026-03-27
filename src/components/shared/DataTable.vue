<template>
  <div class="card-base overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr :style="{ borderBottom: '1px solid hsl(var(--border-light))' }">
            <th
              v-for="col in columns"
              :key="col.key"
              class="table-header text-left pb-3 px-5 pt-4"
              :style="col.width ? { width: col.width } : {}"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody v-if="data.length > 0">
          <tr
            v-for="(row, rowIndex) in data"
            :key="rowIndex"
            class="hover:bg-surface"
            :class="rowClass?.(row)"
            :style="{ borderBottom: '1px solid hsl(var(--border-light))', transition: 'var(--transition-fast)' }"
          >
            <td v-for="col in columns" :key="col.key" class="py-3 px-5">
              <slot :name="`cell-${col.key}`" :row="row" :value="(row as Record<string, unknown>)[col.key]">
                {{ (row as Record<string, unknown>)[col.key] }}
              </slot>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td :colspan="columns.length" class="text-center py-12 text-content-tertiary">
              <slot name="empty">
                <div class="flex flex-col items-center gap-2">
                  <svg class="w-10 h-10 text-content-tertiary opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M13 2v7h7"/>
                  </svg>
                  <span class="text-sm">{{ emptyText }}</span>
                </div>
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from '@/types'

defineProps<{
  columns: TableColumn[]
  data: Record<string, unknown>[]
  emptyText?: string
  rowClass?: (row: Record<string, unknown>) => string
}>()
</script>
