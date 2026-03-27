import type { BorrowRecord } from '@/types'

export const borrows: BorrowRecord[] = [
  { id: 'JY20260301', readerId: 'RD00001', readerName: '张明辉', bookId: 'B001', bookTitle: '三体', borrowDate: '2026-03-01', dueDate: '2026-04-01', returnDate: null, status: 'active' },
  { id: 'JY20260302', readerId: 'RD00001', readerName: '张明辉', bookId: 'B002', bookTitle: '深入理解计算机系统', borrowDate: '2026-03-20', dueDate: '2026-04-20', returnDate: null, status: 'active' },
  { id: 'JY20260303', readerId: 'RD00001', readerName: '张明辉', bookId: 'B006', bookTitle: 'JavaScript高级程序设计', borrowDate: '2026-02-10', dueDate: '2026-03-10', returnDate: '2026-03-08', status: 'returned' },
  { id: 'JY20260304', readerId: 'RD00002', readerName: '李思琪', bookId: 'B003', bookTitle: '百年孤独', borrowDate: '2026-03-18', dueDate: '2026-04-18', returnDate: null, status: 'active' },
  { id: 'JY20260305', readerId: 'RD00002', readerName: '李思琪', bookId: 'B014', bookTitle: '月亮与六便士', borrowDate: '2026-03-05', dueDate: '2026-04-05', returnDate: null, status: 'active' },
  { id: 'JY20260306', readerId: 'RD00003', readerName: '王博远', bookId: 'B004', bookTitle: '人类简史', borrowDate: '2026-02-15', dueDate: '2026-03-15', returnDate: null, status: 'overdue' },
  { id: 'JY20260307', readerId: 'RD00004', readerName: '陈雨萱', bookId: 'B015', bookTitle: 'Python编程：从入门到实践', borrowDate: '2026-03-10', dueDate: '2026-04-10', returnDate: null, status: 'active' },
  { id: 'JY20260308', readerId: 'RD00004', readerName: '陈雨萱', bookId: 'B018', bookTitle: '1984', borrowDate: '2026-03-22', dueDate: '2026-04-22', returnDate: null, status: 'active' },
  { id: 'JY20260309', readerId: 'RD00005', readerName: '刘子轩', bookId: 'B005', bookTitle: '活着', borrowDate: '2026-02-20', dueDate: '2026-03-20', returnDate: '2026-03-18', status: 'returned' },
  { id: 'JY20260310', readerId: 'RD00006', readerName: '赵悦宁', bookId: 'B007', bookTitle: '经济学原理', borrowDate: '2026-03-01', dueDate: '2026-04-01', returnDate: null, status: 'active' },
  { id: 'JY20260311', readerId: 'RD00007', readerName: '孙浩然', bookId: 'B009', bookTitle: '算法导论', borrowDate: '2026-02-01', dueDate: '2026-03-01', returnDate: null, status: 'overdue' },
  { id: 'JY20260312', readerId: 'RD00007', readerName: '孙浩然', bookId: 'B011', bookTitle: '从0到1', borrowDate: '2026-03-15', dueDate: '2026-04-15', returnDate: null, status: 'active' },
  { id: 'JY20260313', readerId: 'RD00007', readerName: '孙浩然', bookId: 'B017', bookTitle: '思考，快与慢', borrowDate: '2026-01-10', dueDate: '2026-02-10', returnDate: '2026-02-08', status: 'returned' },
  { id: 'JY20260314', readerId: 'RD00009', readerName: '吴天磊', bookId: 'B010', bookTitle: '万历十五年', borrowDate: '2026-03-08', dueDate: '2026-04-08', returnDate: null, status: 'active' },
  { id: 'JY20260315', readerId: 'RD00009', readerName: '吴天磊', bookId: 'B020', bookTitle: '枪炮、病菌与钢铁', borrowDate: '2026-02-25', dueDate: '2026-03-25', returnDate: null, status: 'overdue' },
  { id: 'JY20260316', readerId: 'RD00010', readerName: '郑雅文', bookId: 'B008', bookTitle: '追风筝的人', borrowDate: '2026-03-12', dueDate: '2026-04-12', returnDate: null, status: 'active' },
  { id: 'JY20260317', readerId: 'RD00011', readerName: '黄文博', bookId: 'B012', bookTitle: '高等数学', borrowDate: '2026-03-25', dueDate: '2026-04-25', returnDate: null, status: 'active' },
  { id: 'JY20260318', readerId: 'RD00007', readerName: '孙浩然', bookId: 'B013', bookTitle: '设计中的设计', borrowDate: '2026-01-20', dueDate: '2026-02-20', returnDate: '2026-02-18', status: 'returned' },
]
