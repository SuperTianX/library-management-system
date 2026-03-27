import type { Book, SelectOption } from '@/types'

export const bookCategories: SelectOption[] = [
  { label: '文学小说', value: '文学小说' },
  { label: '科技工程', value: '科技工程' },
  { label: '历史人文', value: '历史人文' },
  { label: '经济管理', value: '经济管理' },
  { label: '教育教材', value: '教育教材' },
  { label: '艺术设计', value: '艺术设计' },
]

export const bookStatusOptions: SelectOption[] = [
  { label: '可借阅', value: 'available' },
  { label: '库存紧张', value: 'low' },
  { label: '已借完', value: 'unavailable' },
]

export const books: Book[] = [
  { id: 'B001', isbn: '978-7-5447-5765-8', title: '三体', author: '刘慈欣', category: '文学小说', publisher: '重庆出版社', publishDate: '2008-01-01', stock: 10, available: 3, status: 'available' },
  { id: 'B002', isbn: '978-7-111-40701-0', title: '深入理解计算机系统', author: 'Randal E. Bryant', category: '科技工程', publisher: '机械工业出版社', publishDate: '2016-11-01', stock: 8, available: 2, status: 'low' },
  { id: 'B003', isbn: '978-7-5442-7486-1', title: '百年孤独', author: '加西亚·马尔克斯', category: '文学小说', publisher: '南海出版公司', publishDate: '2011-06-01', stock: 6, available: 4, status: 'available' },
  { id: 'B004', isbn: '978-7-5086-5erta', title: '人类简史', author: '尤瓦尔·赫拉利', category: '历史人文', publisher: '中信出版社', publishDate: '2014-11-01', stock: 7, available: 1, status: 'low' },
  { id: 'B005', isbn: '978-7-02-008655-0', title: '活着', author: '余华', category: '文学小说', publisher: '作家出版社', publishDate: '2012-08-01', stock: 12, available: 8, status: 'available' },
  { id: 'B006', isbn: '978-7-115-27579-0', title: 'JavaScript高级程序设计', author: 'Matt Frisbie', category: '科技工程', publisher: '人民邮电出版社', publishDate: '2020-10-01', stock: 5, available: 0, status: 'unavailable' },
  { id: 'B007', isbn: '978-7-301-15erta', title: '经济学原理', author: 'N.格里高利·曼昆', category: '经济管理', publisher: '北京大学出版社', publishDate: '2015-05-01', stock: 9, available: 6, status: 'available' },
  { id: 'B008', isbn: '978-7-5327-5980-4', title: '追风筝的人', author: '卡勒德·胡赛尼', category: '文学小说', publisher: '上海人民出版社', publishDate: '2006-05-01', stock: 8, available: 5, status: 'available' },
  { id: 'B009', isbn: '978-7-111-21382-6', title: '算法导论', author: 'Thomas H. Cormen', category: '科技工程', publisher: '机械工业出版社', publishDate: '2013-01-01', stock: 4, available: 2, status: 'low' },
  { id: 'B010', isbn: '978-7-108-03612-7', title: '万历十五年', author: '黄仁宇', category: '历史人文', publisher: '生活·读书·新知三联书店', publishDate: '1997-05-01', stock: 6, available: 4, status: 'available' },
  { id: 'B011', isbn: '978-7-5086-3818-7', title: '从0到1', author: '彼得·蒂尔', category: '经济管理', publisher: '中信出版社', publishDate: '2015-01-01', stock: 5, available: 3, status: 'available' },
  { id: 'B012', isbn: '978-7-04-021411-5', title: '高等数学', author: '同济大学数学系', category: '教育教材', publisher: '高等教育出版社', publishDate: '2007-04-01', stock: 20, available: 15, status: 'available' },
  { id: 'B013', isbn: '978-7-5306-6517-3', title: '设计中的设计', author: '原研哉', category: '艺术设计', publisher: '广西师范大学出版社', publishDate: '2010-09-01', stock: 3, available: 0, status: 'unavailable' },
  { id: 'B014', isbn: '978-7-5447-3625-7', title: '月亮与六便士', author: '毛姆', category: '文学小说', publisher: '译林出版社', publishDate: '2013-08-01', stock: 7, available: 5, status: 'available' },
  { id: 'B015', isbn: '978-7-115-38310-5', title: 'Python编程：从入门到实践', author: 'Eric Matthes', category: '科技工程', publisher: '人民邮电出版社', publishDate: '2020-10-01', stock: 6, available: 4, status: 'available' },
  { id: 'B016', isbn: '978-7-04-039664-5', title: '线性代数', author: '同济大学数学系', category: '教育教材', publisher: '高等教育出版社', publishDate: '2014-06-01', stock: 18, available: 12, status: 'available' },
  { id: 'B017', isbn: '978-7-5086-5437-9', title: '思考，快与慢', author: '丹尼尔·卡尼曼', category: '经济管理', publisher: '中信出版社', publishDate: '2012-07-01', stock: 5, available: 2, status: 'low' },
  { id: 'B018', isbn: '978-7-5327-7063-2', title: '1984', author: '乔治·奥威尔', category: '文学小说', publisher: '上海译文出版社', publishDate: '2018-01-01', stock: 6, available: 3, status: 'available' },
  { id: 'B019', isbn: '978-7-5306-7156-3', title: '写给大家看的设计书', author: 'Robin Williams', category: '艺术设计', publisher: '人民邮电出版社', publishDate: '2016-01-01', stock: 4, available: 3, status: 'available' },
  { id: 'B020', isbn: '978-7-108-05198-4', title: '枪炮、病菌与钢铁', author: '贾雷德·戴蒙德', category: '历史人文', publisher: '上海译文出版社', publishDate: '2016-07-01', stock: 5, available: 4, status: 'available' },
]
