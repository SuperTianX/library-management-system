import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import BooksView from '@/views/BooksView.vue'
import BorrowsView from '@/views/BorrowsView.vue'
import ReadersView from '@/views/ReadersView.vue'
import ReportsView from '@/views/ReportsView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    subtitle?: string
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView, meta: { title: '仪表盘', subtitle: '欢迎回来，这是今天的图书馆概览' } },
    { path: '/books', name: 'books', component: BooksView, meta: { title: '图书管理', subtitle: '管理所有馆藏图书信息' } },
    { path: '/borrows', name: 'borrows', component: BorrowsView, meta: { title: '借阅管理', subtitle: '管理图书借阅与归还记录' } },
    { path: '/readers', name: 'readers', component: ReadersView, meta: { title: '读者管理', subtitle: '管理注册读者信息' } },
    { path: '/reports', name: 'reports', component: ReportsView, meta: { title: '数据报表', subtitle: '图书馆运营数据分析' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
