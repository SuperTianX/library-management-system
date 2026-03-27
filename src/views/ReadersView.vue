<template>
  <div class="space-y-5">
    <!-- Toolbar -->
    <div class="card-base p-4 flex items-center gap-3 flex-wrap">
      <SearchInput v-model="searchQuery" placeholder="搜索姓名、编号、电话..." class="w-64" />
      <SelectDropdown v-model="statusFilter" :options="readerStatusOptions" placeholder="全部状态" class="w-32" />
      <div class="flex-1" />
      <button class="btn-primary" @click="openAdd">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg>
        新增读者
      </button>
    </div>

    <!-- Table -->
    <DataTable :columns="columns" :data="(paginatedItems as Record<string, unknown>[])" empty-text="暂无读者数据">
      <template #cell-name="{ row }">
        <div class="flex items-center gap-2">
          <div
            class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
            :style="{ background: avatarBg(row as Record<string, unknown>), color: avatarColorFn(row as Record<string, unknown>) }"
          >{{ ((row as Record<string, unknown>).name as string)[0] }}</div>
          <span class="font-medium text-content">{{ (row as Record<string, unknown>).name }}</span>
        </div>
      </template>
      <template #cell-borrowCount="{ row }">
        <span
          class="inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-semibold"
          :style="{ background: 'hsl(var(--stat-blue-bg))', color: 'hsl(var(--stat-blue))' }"
        >{{ (row as Record<string, unknown>).borrowCount }}</span>
      </template>
      <template #cell-status="{ row }">
        <StatusBadge
          :status="(row as Record<string, unknown>).status as string"
          :label="(row as Record<string, unknown>).status === 'active' ? '正常' : '已停用'"
        />
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center gap-3">
          <span class="action-link-primary" @click="openDetail(row as Record<string, unknown>)">详情</span>
          <span class="action-link-primary" @click="openEdit(row as Record<string, unknown>)">编辑</span>
        </div>
      </template>
    </DataTable>

    <PaginationBar v-model:current-page="currentPage" :total-pages="totalPages" :total="total" />

    <!-- Add/Edit Modal -->
    <ModalDialog v-model:visible="showModal" :title="editingReader ? '编辑读者' : '新增读者'" width="480px">
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label">姓名</label>
            <input v-model="form.name" class="form-input" placeholder="请输入姓名" />
          </div>
          <div>
            <label class="form-label">性别</label>
            <SelectDropdown v-model="form.gender" :options="genderOptions" placeholder="选择性别" />
          </div>
        </div>
        <div>
          <label class="form-label">联系方式</label>
          <input v-model="form.phone" class="form-input" placeholder="138-xxxx-xxxx" />
        </div>
        <div>
          <label class="form-label">邮箱</label>
          <input v-model="form.email" type="email" class="form-input" placeholder="example@mail.com" />
        </div>
      </div>
      <template #footer>
        <button class="btn-secondary" @click="showModal = false">取消</button>
        <button class="btn-primary" @click="saveReader">保存</button>
      </template>
    </ModalDialog>

    <!-- Detail Modal -->
    <ModalDialog v-model:visible="showDetail" title="读者详情" width="640px">
      <template v-if="detailReader">
        <!-- Info Card -->
        <div class="card-base p-4 mb-4" style="box-shadow: none;">
          <div class="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <div><span class="text-content-tertiary">读者编号：</span><span class="font-medium text-content">{{ detailReader.id }}</span></div>
            <div><span class="text-content-tertiary">姓名：</span><span class="font-medium text-content">{{ detailReader.name }}</span></div>
            <div><span class="text-content-tertiary">性别：</span><span class="text-content">{{ detailReader.gender }}</span></div>
            <div><span class="text-content-tertiary">联系方式：</span><span class="text-content">{{ detailReader.phone }}</span></div>
            <div><span class="text-content-tertiary">邮箱：</span><span class="text-content">{{ detailReader.email }}</span></div>
            <div><span class="text-content-tertiary">注册日期：</span><span class="text-content">{{ detailReader.registerDate }}</span></div>
            <div><span class="text-content-tertiary">当前借阅：</span><span class="font-semibold" :style="{ color: 'hsl(var(--stat-blue))' }">{{ detailReader.borrowCount }} 本</span></div>
            <div><span class="text-content-tertiary">累计借阅：</span><span class="text-content">{{ detailReader.totalBorrowed }} 次</span></div>
          </div>
        </div>

        <!-- Borrow History -->
        <h4 class="text-sm font-semibold text-content mb-3">借阅历史</h4>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr :style="{ borderBottom: '1px solid hsl(var(--border-light))' }">
                <th class="table-header text-left pb-2">书名</th>
                <th class="table-header text-left pb-2">借出日期</th>
                <th class="table-header text-left pb-2">应还日期</th>
                <th class="table-header text-left pb-2">归还日期</th>
                <th class="table-header text-left pb-2">状态</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="record in readerBorrows"
                :key="record.id"
                :style="{ borderBottom: '1px solid hsl(var(--border-light))' }"
              >
                <td class="py-2 text-content">{{ record.bookTitle }}</td>
                <td class="py-2 text-content-tertiary">{{ record.borrowDate }}</td>
                <td class="py-2 text-content-tertiary">{{ record.dueDate }}</td>
                <td class="py-2 text-content-tertiary">{{ record.returnDate || '—' }}</td>
                <td class="py-2">
                  <StatusBadge :status="record.status" :label="borrowStatusLabel(record.status)" />
                </td>
              </tr>
              <tr v-if="readerBorrows.length === 0">
                <td colspan="5" class="py-6 text-center text-content-tertiary text-xs">暂无借阅记录</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
      <template #footer>
        <button class="btn-secondary" @click="showDetail = false">关闭</button>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, inject } from 'vue'
import type { Reader, SelectOption } from '@/types'
import { readers as mockReaders } from '@/data/readers'
import { borrows } from '@/data/borrows'
import { usePagination } from '@/composables/usePagination'
import SearchInput from '@/components/shared/SearchInput.vue'
import SelectDropdown from '@/components/shared/SelectDropdown.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import DataTable from '@/components/shared/DataTable.vue'
import PaginationBar from '@/components/shared/PaginationBar.vue'
import ModalDialog from '@/components/shared/ModalDialog.vue'

const showToast = inject<(msg: string, sub: string) => void>('showToast')

const columns = [
  { key: 'id', label: '读者编号', width: '100px' },
  { key: 'name', label: '姓名', width: '140px' },
  { key: 'gender', label: '性别', width: '60px' },
  { key: 'phone', label: '联系方式', width: '140px' },
  { key: 'registerDate', label: '注册日期', width: '110px' },
  { key: 'borrowCount', label: '借阅数', width: '70px' },
  { key: 'status', label: '状态', width: '80px' },
  { key: 'actions', label: '操作', width: '100px' },
]

const readerStatusOptions: SelectOption[] = [
  { label: '正常', value: 'active' },
  { label: '已停用', value: 'suspended' },
]
const genderOptions: SelectOption[] = [
  { label: '男', value: '男' },
  { label: '女', value: '女' },
]

const allReaders = ref<Reader[]>([...mockReaders])
const searchQuery = ref('')
const statusFilter = ref('')

const filteredReaders = computed(() => {
  return allReaders.value.filter(r => {
    const matchSearch = !searchQuery.value || r.name.includes(searchQuery.value) || r.id.includes(searchQuery.value) || r.phone.includes(searchQuery.value)
    const matchStatus = !statusFilter.value || r.status === statusFilter.value
    return matchSearch && matchStatus
  })
})

const { currentPage, totalPages, total, paginatedItems, resetPage } = usePagination(filteredReaders)
watch([searchQuery, statusFilter], () => resetPage())

const avatarColors = [
  { bg: 'hsl(var(--stat-blue-bg))', text: 'hsl(var(--stat-blue))' },
  { bg: 'hsl(var(--stat-green-bg))', text: 'hsl(var(--stat-green))' },
  { bg: 'hsl(var(--stat-amber-bg))', text: 'hsl(var(--stat-amber))' },
  { bg: 'hsl(var(--stat-purple-bg))', text: 'hsl(var(--stat-purple))' },
]
function avatarBg(row: Record<string, unknown>) {
  return avatarColors[(row.name as string).charCodeAt(0) % avatarColors.length].bg
}
function avatarColorFn(row: Record<string, unknown>) {
  return avatarColors[(row.name as string).charCodeAt(0) % avatarColors.length].text
}

// Add / Edit
const showModal = ref(false)
const editingReader = ref<Reader | null>(null)
const form = ref({ name: '', gender: '', phone: '', email: '' })

function openAdd() {
  editingReader.value = null
  form.value = { name: '', gender: '', phone: '', email: '' }
  showModal.value = true
}

function openEdit(row: Record<string, unknown>) {
  const reader = row as unknown as Reader
  editingReader.value = reader
  form.value = { name: reader.name, gender: reader.gender, phone: reader.phone, email: reader.email }
  showModal.value = true
}

function saveReader() {
  if (!form.value.name) return
  if (editingReader.value) {
    const idx = allReaders.value.findIndex(r => r.id === editingReader.value!.id)
    if (idx !== -1) {
      allReaders.value[idx] = { ...allReaders.value[idx], name: form.value.name, gender: form.value.gender as '男' | '女', phone: form.value.phone, email: form.value.email }
    }
    showToast?.('读者信息已更新', `${form.value.name} 的信息已修改`)
  } else {
    const newId = `RD${String(allReaders.value.length + 1).padStart(5, '0')}`
    allReaders.value.unshift({
      id: newId,
      name: form.value.name,
      gender: (form.value.gender || '男') as '男' | '女',
      phone: form.value.phone,
      email: form.value.email,
      registerDate: new Date().toISOString().slice(0, 10),
      borrowCount: 0,
      totalBorrowed: 0,
      status: 'active',
    })
    showToast?.('新增读者成功', `${form.value.name} 已完成注册`)
  }
  showModal.value = false
}

// Detail
const showDetail = ref(false)
const detailReader = ref<Reader | null>(null)

function openDetail(row: Record<string, unknown>) {
  detailReader.value = row as unknown as Reader
  showDetail.value = true
}

const readerBorrows = computed(() => {
  if (!detailReader.value) return []
  return borrows.filter(b => b.readerId === detailReader.value!.id)
})

function borrowStatusLabel(s: string) {
  const map: Record<string, string> = { active: '借阅中', returned: '已归还', overdue: '已逾期' }
  return map[s] || s
}
</script>
