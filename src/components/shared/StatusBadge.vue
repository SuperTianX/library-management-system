<template>
  <span :class="badgeClass">{{ label }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status: string
  label: string
}>()

const statusMap: Record<string, string> = {
  available: 'badge-success',
  active: 'badge-info',
  returned: 'badge-success',
  overdue: 'badge-danger',
  low: 'badge-warning',
  suspended: 'badge-danger',
  unavailable: 'badge-danger',
}

const badgeClass = computed(() => statusMap[props.status] || 'badge-info')
</script>
