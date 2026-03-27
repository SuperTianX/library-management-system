# 智慧图书管理系统

基于 Vue 3 + TypeScript + Vite + Tailwind CSS + ECharts 构建的现代化图书管理系统前端（完全由Qoder生成）。

## 技术栈

- **Vue 3** — Composition API + `<script setup>`
- **TypeScript** — 全量类型覆盖
- **Vite** — 快速构建与热更新
- **Tailwind CSS** — 原子化 CSS + 自定义设计系统
- **ECharts** — 数据可视化图表
- **Vue Router** — 客户端路由

## 功能模块

| 模块 | 路由 | 说明 |
|------|------|------|
| 仪表盘 | `/` | 统计卡片、借阅趋势图、分类饼图、最近借阅、热门排行、系统通知 |
| 图书管理 | `/books` | 图书列表、搜索/分类/状态筛选、新增/编辑/删除图书、分页 |
| 借阅管理 | `/borrows` | 借阅记录、借阅登记、归还操作、逾期高亮、状态筛选 |
| 读者管理 | `/readers` | 读者列表、新增/编辑读者、读者详情（含借阅历史）、状态管理 |
| 数据报表 | `/reports` | 月度借还柱状图、分类饼图、读者增长趋势、逾期率趋势、借阅排行榜 |

## 项目结构

```
src/
├── main.ts                     # 入口文件
├── App.vue                     # 布局壳（侧边栏 + 顶栏 + 路由视图）
├── style.css                   # 设计系统（CSS 变量 + 组件类）
├── router/index.ts             # 路由配置
├── types/index.ts              # TypeScript 类型定义
├── data/                       # 模拟数据
│   ├── books.ts
│   ├── borrows.ts
│   └── readers.ts
├── composables/
│   └── usePagination.ts        # 分页逻辑复用
├── components/
│   ├── Sidebar.vue             # 侧边栏导航
│   ├── TopBar.vue              # 顶栏
│   ├── shared/                 # 通用 UI 组件
│   │   ├── DataTable.vue
│   │   ├── ModalDialog.vue
│   │   ├── ConfirmDialog.vue
│   │   ├── PaginationBar.vue
│   │   ├── SearchInput.vue
│   │   ├── SelectDropdown.vue
│   │   └── StatusBadge.vue
│   └── reports/                # 报表图表组件
│       ├── MonthlyBorrowChart.vue
│       ├── CategoryBorrowPie.vue
│       ├── ReaderGrowthChart.vue
│       ├── OverdueRateChart.vue
│       └── TopBorrowersChart.vue
└── views/                      # 页面视图
    ├── DashboardView.vue
    ├── BooksView.vue
    ├── BorrowsView.vue
    ├── ReadersView.vue
    └── ReportsView.vue
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 类型检查
npx vue-tsc --noEmit

# 构建生产版本
npm run build
```

## 设计系统

所有设计 token 定义在 `src/style.css` 和 `tailwind.config.ts` 中：

- **色彩**：基于 HSL 的蓝色主色调，含 brand/surface/content/stat 四组语义色
- **阴影**：card / card-hover / stat 三级阴影
- **渐变**：brand / sidebar / stat 系列渐变
- **组件类**：`.card-base`、`.btn-primary/secondary/danger`、`.badge-*`、`.form-input`、`.nav-item` 等

扩展时只需修改 CSS 变量即可全局生效。
