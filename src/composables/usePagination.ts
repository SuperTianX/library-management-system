import { ref, computed, watch, type Ref, type ComputedRef } from 'vue'

export function usePagination<T>(items: Ref<T[]> | ComputedRef<T[]>, pageSize = 10) {
  const currentPage = ref(1)

  const total = computed(() => items.value.length)
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize)))

  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * pageSize
    return items.value.slice(start, start + pageSize)
  })

  function goToPage(n: number) {
    if (n >= 1 && n <= totalPages.value) {
      currentPage.value = n
    }
  }

  function resetPage() {
    currentPage.value = 1
  }

  watch(total, () => {
    if (currentPage.value > totalPages.value) {
      currentPage.value = totalPages.value
    }
  })

  return { currentPage, totalPages, total, paginatedItems, goToPage, resetPage, pageSize }
}
