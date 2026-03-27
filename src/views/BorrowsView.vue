<template>
  <div class="space-y-5">
    <!-- Toolbar -->
    <div class="card-base p-4 flex items-center gap-3 flex-wrap">
      <SearchInput v-model="searchQuery" placeholder="搜索读者、书名..." class="w-64" />
      <SelectDropdown v-model="statusFilter" :options="borrowStatusOptions" placeholder="全部状态" class="w-32" />
      <div class="flex-1" />
      <button class="btn-primary" @click="openBorrow">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/></svg>
        借阅登记
      </button>
    </div>

    <!-- Table -->
    <DataTable
      :columns="columns"
      :data="(paginatedItems as Record<string, unknown>[])"
      :row-class="rowClass"
      empty-text="暂无借阅记录"
    >
      <template #cell-readerName="{ row }">
        <div class="flex items-center gap-2">
          <div
            class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
            :style="{ background: avatarBg(row as Record<string, unknown>), color: avatarColor(row as Record<string, unknown>) }"
          >{{ ((row as Record<string, unknown>).readerName as string)[0] }}</div>
          <span class="font-medium text-content">{{ (row as Record<string, unknown>).readerName }}</span>
        </div>
      </template>
      <template #cell-bookTitle="{ row }">
        <span class="text-content-secondary max-w-[180px] truncate block">{{ (row as Record<string, unknown>).bookTitle }}</span>
      </template>
      <template #cell-returnDate="{ row }">
        <span class="text-content-tertiary">{{ (row as Record<string, unknown>).returnDate || '—' }}</span>
      </template>
      <template #cell-status="{ row }">
        <StatusBadge :status="(row as Record<string, unknown>).status as string" :label="statusLabel((row as Record<string, unknown>).status as string)" />
      </template>
      <template #cell-actions="{ row }">
        <button
          v-if="(row as Record<string, unknown>).status !== 'returned'"
          class="action-link-primary"
          @click="returnBook(row as Record<string, unknown>)"
        >归还</button>
        <span v-else class="text-xs text-content-tertiary">已完成</span>
      </template>
    </DataTable>

    <PaginationBar v-model:current-page="currentPage" :total-pages="totalPages" :total="total" />

    <!-- Borrow Modal -->
    <ModalDialog v-model:visible="showModal" title="借阅登记" width="480px">
      <div class="space-y-4">
        <div>
          <label class="form-label">读者</label>
          <SelectDropdown v-model="borrowForm.readerId" :options="readerOptions" placeholder="选择读者" />
        </div>
        <div>
          <label class="form-label">图书</label>
          <SelectDropdown v-model="borrowForm.bookId" :options="availableBookOptions" placeholder="选择图书（仅显示可借）" />
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label">借出日期</label>
            <input v-model="borrowForm.borrowDate" type="date" class="form-input" />
          </div>
          <div>
            <label class="form-label">借阅天数</label>
            <input v-model.number="borrowForm.days" type="number" min="1" max="90" class="form-input" />
          </div>
        </div>
        <div class="text-xs text-content-tertiary">
          应还日期：<span class="font-medium text-content-secondary">{{ computedDueDate }}</span>
        </div>
      </div>
      <template #footer>
        <button class="btn-secondary" @click="showModal = false">取消</button>
        <button class="btn-primary" @click="saveBorrow">确认登记</button>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, inject } from 'vue'
import type { BorrowRecord, SelectOption } from '@/types'
import { borrows as mockBorrows } from '@/data/borrows'
import { books } from '@/data/books'
import { readers } from '@/data/readers'
import { usePagination } from '@/composables/usePagination'
import SearchInput from '@/components/shared/SearchInput.vue'
import SelectDropdown from '@/components/shared/SelectDropdown.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import DataTable from '@/components/shared/DataTable.vue'
import PaginationBar from '@/components/shared/PaginationBar.vue'
import ModalDialog from '@/components/shared/ModalDialog.vue'

const showToast = inject<(msg: string, sub: string) => void>('showToast')

const columns = [
  { key: 'id', label: '借阅编号', width: '120px' },
  { key: 'readerName', label: '读者', width: '140px' },
  { key: 'bookTitle', label: '书名' },
  { key: 'borrowDate', label: '借出日期', width: '110px' },
  { key: 'dueDate', label: '应还日期', width: '110px' },
  { key: 'returnDate', label: '归还日期', width: '110px' },
  { key: 'status', label: '状态', width: '90px' },
  { key: 'actions', label: '操作', width: '70px' },
]

const borrowStatusOptions: SelectOption[] = [
  { label: '借阅中', value: 'active' },
  { label: '已归还', value: 'returned' },
  { label: '已逾期', value: 'overdue' },
]

const allBorrows = ref<BorrowRecord[]>([...mockBorrows])
const searchQuery = ref('')
const statusFilter = ref('')

const filteredBorrows = computed(() => {
  return allBorrows.value.filter(b => {
    const matchSearch = !searchQuery.value || b.readerName.includes(searchQuery.value) || b.bookTitle.includes(searchQuery.value)
    const matchStatus = !statusFilter.value || b.status === statusFilter.value
    return matchSearch && matchStatus
  })
})

const { currentPage, totalPages, total, paginatedItems, resetPage } = usePagination(filteredBorrows)
watch([searchQuery, statusFilter], () => resetPage())

const avatarColors = [
  { bg: 'hsl(var(--stat-blue-bg))', text: 'hsl(var(--stat-blue))' },
  { bg: 'hsl(var(--stat-green-bg))', text: 'hsl(var(--stat-green))' },
  { bg: 'hsl(var(--stat-amber-bg))', text: 'hsl(var(--stat-amber))' },
  { bg: 'hsl(var(--stat-purple-bg))', text: 'hsl(var(--stat-purple))' },
]

function avatarBg(row: Record<string, unknown>) {
  const name = row.readerName as string
  return avatarColors[name.charCodeAt(0) % avatarColors.length].bg
}
function avatarColor(row: Record<string, unknown>) {
  const name = row.readerName as string
  return avatarColors[name.charCodeAt(0) % avatarColors.length].text
}

function statusLabel(s: string) {
  const map: Record<string, string> = { active: '借阅中', returned: '已归还', overdue: '已逾期' }
  return map[s] || s
}

function rowClass(row: Record<string, unknown>) {
  return row.status === 'overdue' ? 'row-overdue' : ''
}

function returnBook(row: Record<string, unknown>) {
  const borrow = row as unknown as BorrowRecord
  const idx = allBorrows.value.findIndex(b => b.id === borrow.id)
  if (idx !== -1) {
    allBorrows.value[idx] = { ...allBorrows.value[idx], status: 'returned', returnDate: new Date().toISOString().slice(0, 10) }
    showToast?.('归还成功', `《${borrow.bookTitle}》已归还`)
  }
}

// New borrow
const showModal = ref(false)
const borrowForm = ref({ readerId: '', bookId: '', borrowDate: new Date().toISOString().slice(0, 10), days: 30 })

const readerOptions = computed<SelectOption[]>(() =>
  readers.filter(r => r.status === 'active').map(r => ({ label: `${r.name} (${r.id})`, value: r.id }))
)

const availableBookOptions = computed<SelectOption[]>(() =>
  books.filter(b => b.available > 0).map(b => ({ label: `${b.title} — ${b.author}`, value: b.id }))
)

const computedDueDate = computed(() => {
  if (!borrowForm.value.borrowDate) return '—'
  const d = new Date(borrowForm.value.borrowDate)
  d.setDate(d.getDate() + borrowForm.value.days)
  return d.toISOString().slice(0, 10)
})

function openBorrow() {
  borrowForm.value = { readerId: '', bookId: '', borrowDate: new Date().toISOString().slice(0, 10), days: 30 }
  showModal.value = true
}

function saveBorrow() {
  if (!borrowForm.value.readerId || !borrowForm.value.bookId) return
  const reader = readers.find(r => r.id === borrowForm.value.readerId)
  const book = books.find(b => b.id === borrowForm.value.bookId)
  if (!reader || !book) return

  const newId = `JY${Date.now().toString().slice(-8)}`
  allBorrows.value.unshift({
    id: newId,
    readerId: reader.id,
    readerName: reader.name,
    bookId: book.id,
    bookTitle: book.title,
    borrowDate: borrowForm.value.borrowDate,
    dueDate: computedDueDate.value,
    returnDate: null,
    status: 'active',
  })
  showToast?.('借阅登记成功', `${reader.name} 借阅了《${book.title}》`)
  showModal.value = false
}
</script>
