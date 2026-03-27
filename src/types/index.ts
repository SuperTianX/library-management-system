export type BookCategory = '文学小说' | '科技工程' | '历史人文' | '经济管理' | '教育教材' | '艺术设计'

export interface Book {
  id: string
  isbn: string
  title: string
  author: string
  category: BookCategory
  publisher: string
  publishDate: string
  stock: number
  available: number
  status: 'available' | 'low' | 'unavailable'
}

export interface BorrowRecord {
  id: string
  readerId: string
  readerName: string
  bookId: string
  bookTitle: string
  borrowDate: string
  dueDate: string
  returnDate: string | null
  status: 'active' | 'returned' | 'overdue'
}

export interface Reader {
  id: string
  name: string
  gender: '男' | '女'
  phone: string
  email: string
  registerDate: string
  borrowCount: number
  totalBorrowed: number
  status: 'active' | 'suspended'
}

export interface TableColumn {
  key: string
  label: string
  width?: string
}

export interface SelectOption {
  label: string
  value: string
}
