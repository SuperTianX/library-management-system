<template>
  <div class="space-y-5">
    <!-- Toolbar -->
    <div class="card-base p-4 flex items-center gap-3 flex-wrap">
      <SearchInput v-model="searchQuery" placeholder="搜索书名、作者..." class="w-64" />
      <SelectDropdown v-model="categoryFilter" :options="bookCategories" placeholder="全部分类" class="w-36" />
      <SelectDropdown v-model="statusFilter" :options="bookStatusOptions" placeholder="全部状态" class="w-32" />
      <div class="flex-1" />
      <button class="btn-primary" @click="openAdd">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        新增图书
      </button>
    </div>

    <!-- Table -->
    <DataTable :columns="columns" :data="(paginatedItems as Record<string, unknown>[])" empty-text="暂无图书数据">
      <template #cell-title="{ row }">
        <span class="font-medium text-content">{{ (row as Record<string, unknown>).title }}</span>
      </template>
      <template #cell-category="{ row }">
        <span class="badge-info">{{ (row as Record<string, unknown>).category }}</span>
      </template>
      <template #cell-stock="{ row }">
        <span class="text-content-secondary">{{ (row as Record<string, unknown>).available }}/{{ (row as Record<string, unknown>).stock }}</span>
      </template>
      <template #cell-status="{ row }">
        <StatusBadge :status="(row as Record<string, unknown>).status as string" :label="statusLabel((row as Record<string, unknown>).status as string)" />
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center gap-3">
          <span class="action-link-primary" @click="openEdit(row as Record<string, unknown>)">编辑</span>
          <span class="action-link-danger" @click="openDelete(row as Record<string, unknown>)">删除</span>
        </div>
      </template>
    </DataTable>

    <!-- Pagination -->
    <PaginationBar
      v-model:current-page="currentPage"
      :total-pages="totalPages"
      :total="total"
    />

    <!-- Add/Edit Modal -->
    <ModalDialog v-model:visible="showModal" :title="editingBook ? '编辑图书' : '新增图书'" width="520px">
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label">ISBN</label>
            <input v-model="form.isbn" class="form-input" placeholder="978-7-xxx-xxxxx-x" />
          </div>
          <div>
            <label class="form-label">书名</label>
            <input v-model="form.title" class="form-input" placeholder="请输入书名" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label">作者</label>
            <input v-model="form.author" class="form-input" placeholder="请输入作者" />
          </div>
          <div>
            <label class="form-label">分类</label>
            <SelectDropdown v-model="form.category" :options="bookCategories" placeholder="选择分类" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label">出版社</label>
            <input v-model="form.publisher" class="form-input" placeholder="请输入出版社" />
          </div>
          <div>
            <label class="form-label">库存数量</label>
            <input v-model.number="form.stock" type="number" min="0" class="form-input" placeholder="0" />
          </div>
        </div>
      </div>
      <template #footer>
        <button class="btn-secondary" @click="showModal = false">取消</button>
        <button class="btn-primary" @click="saveBook">保存</button>
      </template>
    </ModalDialog>

    <!-- Delete Confirm -->
    <ConfirmDialog
      v-model:visible="showDeleteConfirm"
      title="确认删除"
      :message="`确定要删除《${deletingBook?.title}》吗？此操作不可撤销。`"
      confirm-text="删除"
      :danger="true"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, inject } from 'vue'
import type { Book } from '@/types'
import { books as mockBooks, bookCategories, bookStatusOptions } from '@/data/books'
import { usePagination } from '@/composables/usePagination'
import SearchInput from '@/components/shared/SearchInput.vue'
import SelectDropdown from '@/components/shared/SelectDropdown.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import DataTable from '@/components/shared/DataTable.vue'
import PaginationBar from '@/components/shared/PaginationBar.vue'
import ModalDialog from '@/components/shared/ModalDialog.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'

const showToast = inject<(msg: string, sub: string) => void>('showToast')

const columns = [
  { key: 'isbn', label: 'ISBN', width: '150px' },
  { key: 'title', label: '书名' },
  { key: 'author', label: '作者', width: '130px' },
  { key: 'category', label: '分类', width: '100px' },
  { key: 'publisher', label: '出版社', width: '160px' },
  { key: 'stock', label: '库存', width: '70px' },
  { key: 'status', label: '状态', width: '90px' },
  { key: 'actions', label: '操作', width: '100px' },
]

const allBooks = ref<Book[]>([...mockBooks])
const searchQuery = ref('')
const categoryFilter = ref('')
const statusFilter = ref('')

const filteredBooks = computed(() => {
  return allBooks.value.filter(b => {
    const matchSearch = !searchQuery.value || b.title.includes(searchQuery.value) || b.author.includes(searchQuery.value)
    const matchCategory = !categoryFilter.value || b.category === categoryFilter.value
    const matchStatus = !statusFilter.value || b.status === statusFilter.value
    return matchSearch && matchCategory && matchStatus
  })
})

const { currentPage, totalPages, total, paginatedItems, resetPage } = usePagination(filteredBooks)

watch([searchQuery, categoryFilter, statusFilter], () => resetPage())

function statusLabel(s: string) {
  const map: Record<string, string> = { available: '可借阅', low: '库存紧张', unavailable: '已借完' }
  return map[s] || s
}

// Add / Edit
const showModal = ref(false)
const editingBook = ref<Book | null>(null)
const form = ref({ isbn: '', title: '', author: '', category: '', publisher: '', stock: 0 })

function openAdd() {
  editingBook.value = null
  form.value = { isbn: '', title: '', author: '', category: '', publisher: '', stock: 0 }
  showModal.value = true
}

function openEdit(row: Record<string, unknown>) {
  const book = row as unknown as Book
  editingBook.value = book
  form.value = { isbn: book.isbn, title: book.title, author: book.author, category: book.category, publisher: book.publisher, stock: book.stock }
  showModal.value = true
}

function saveBook() {
  if (!form.value.title || !form.value.author) return
  if (editingBook.value) {
    const idx = allBooks.value.findIndex(b => b.id === editingBook.value!.id)
    if (idx !== -1) {
      const stock = form.value.stock
      const available = Math.min(editingBook.value.available, stock)
      allBooks.value[idx] = {
        ...editingBook.value,
        ...form.value,
        stock,
        available,
        status: available === 0 ? 'unavailable' : available <= 2 ? 'low' : 'available',
      }
    }
    showToast?.('图书信息已更新', `《${form.value.title}》修改成功`)
  } else {
    const stock = form.value.stock
    allBooks.value.unshift({
      id: `B${Date.now()}`,
      ...form.value,
      category: form.value.category as Book['category'],
      publishDate: new Date().toISOString().slice(0, 10),
      available: stock,
      status: stock === 0 ? 'unavailable' : stock <= 2 ? 'low' : 'available',
    })
    showToast?.('新增图书成功', `《${form.value.title}》已入库`)
  }
  showModal.value = false
}

// Delete
const showDeleteConfirm = ref(false)
const deletingBook = ref<Book | null>(null)

function openDelete(row: Record<string, unknown>) {
  deletingBook.value = row as unknown as Book
  showDeleteConfirm.value = true
}

function confirmDelete() {
  if (deletingBook.value) {
    allBooks.value = allBooks.value.filter(b => b.id !== deletingBook.value!.id)
    showToast?.('删除成功', `《${deletingBook.value.title}》已从系统中移除`)
  }
}
</script>
