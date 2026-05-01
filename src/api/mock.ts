// ============================================
// Mock 数据 - 前端独立预览用
// 所有 API 调用在没有后端时自动走 Mock
// ============================================
import type { Tenant, SysUser, SysRole, Course, Product, Order, Venue, Verification, PartyActivity, DashboardStats, PageResult } from '@/types';

// ---------- 租户 ----------
const mockTenants: Tenant[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `党群服务中心 ${String.fromCharCode(65 + i)}`,
  contactName: `联系人${i + 1}`,
  contactPhone: `138${String(10000000 + i).slice(0, 8)}`,
  address: `第${i + 1}街道社区服务中心`,
  businessLicense: `91${String(i).padStart(14, '0')}`,
  status: i < 3 ? 'pending' : i < 15 ? 'active' : 'disabled',
  createdAt: `2026-0${Math.min(i + 1, 9)}-${String(i + 1).padStart(2, '0')} 10:00:00`,
  updatedAt: '2026-05-01 10:00:00',
}));

// ---------- 用户 ----------
const mockUsers: SysUser[] = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  username: `user${i + 1}`,
  nickname: ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十', '郑十一', '王十二', '刘十三', '陈十四', '杨十五', '黄十六', '林十七'][i],
  avatar: '',
  phone: `138${String(10000000 + i).slice(0, 8)}`,
  email: `user${i + 1}@example.com`,
  tenantId: i < 2 ? null : ((i % 3) + 1),
  roleId: i < 1 ? 1 : i < 3 ? 2 : i < 8 ? 3 : 4,
  roleName: i < 1 ? '超级管理员' : i < 3 ? '平台员工' : i < 8 ? '机构管理员' : '机构员工',
  status: i < 12 ? 'active' : 'disabled',
  createdAt: `2026-0${Math.min(i + 1, 9)}-01 10:00:00`,
}));

// ---------- 角色 ----------
const mockRoles: SysRole[] = [
  { id: 1, name: '超级管理员', code: 'SUPER_ADMIN', description: '系统最高权限', tenantId: null, permissions: ['*'], createdAt: '2026-01-01' },
  { id: 2, name: '平台员工', code: 'PLATFORM_STAFF', description: '平台运营人员', tenantId: null, permissions: ['dashboard', 'tenant:manage'], createdAt: '2026-01-01' },
  { id: 3, name: '机构管理员', code: 'ORG_ADMIN', description: '服务机构管理员', tenantId: 1, permissions: ['course:manage', 'product:manage', 'order:manage', 'venue:manage'], createdAt: '2026-01-15' },
  { id: 4, name: '机构员工', code: 'ORG_STAFF', description: '服务机构普通员工', tenantId: 1, permissions: ['verify:manage'], createdAt: '2026-01-15' },
];

// ---------- 课程 ----------
const mockCourses: Course[] = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  tenantId: (i % 3) + 1,
  tenantName: ['阳光社区', '红旗街道', '和平社区'][i % 3],
  title: ['党的二十大精神学习', '基层党建实务', '社区治理创新', '志愿服务培训', '应急管理基础', '群众工作方法', '廉政教育专题', '安全生产业务', '文化建设导论', '社区养老护理', '儿童心理辅导', '急救知识普及', '法律基础常识', '环保行动指南', '数字素养提升', '传统文化鉴赏', '沟通技巧训练', '团队建设方法'][i],
  cover: '',
  description: `${['党建', '培训', '文化', '技能'][i % 4]}类课程`,
  category: ['党建', '培训', '文化', '技能'][i % 4],
  price: [0, 9900, 19900, 29900, 49900][i % 5],
  status: (['draft', 'published', 'published', 'offline'] as const)[i % 4],
  isPublic: i % 3 === 0,
  createdAt: `2026-0${Math.min((i % 9) + 1, 9)}-${String(i + 1).padStart(2, '0')} 10:00:00`,
}));

// ---------- 商品 ----------
const mockProducts: Product[] = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  tenantId: (i % 3) + 1,
  tenantName: ['阳光社区', '红旗街道', '和平社区'][i % 3],
  name: ['党徽徽章', '学习笔记本', '定制T恤', '环保袋', '文化衫', '纪念水杯', '红色书籍套装', '社区地图', '急救包', '志愿服务马甲', '宣传海报', '活动横幅', '签到卡', '时间银行存折', '社区周边'][i],
  cover: '',
  description: `${['文创', '食品', '日用', '服务'][i % 4]}类商品`,
  category: ['文创', '食品', '日用', '服务'][i % 4],
  price: [1500, 2500, 5900, 800, 4500, 3200, 12800, 600, 3800, 2900, 1500, 8800, 500, 1200, 6800][i],
  stock: [100, 200, 50, 300, 80, 150, 30, 500, 60, 40, 120, 20, 1000, 300, 90][i],
  status: i % 4 === 0 ? 'off' : 'on',
  createdAt: `2026-04-${String(i + 1).padStart(2, '0')} 10:00:00`,
}));

// ---------- 订单 ----------
const mockOrders: Order[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  orderNo: `ORD20260501${String(i).padStart(4, '0')}`,
  tenantId: (i % 3) + 1,
  tenantName: ['阳光社区', '红旗街道', '和平社区'][i % 3],
  userId: 100 + i,
  userName: `用户${i + 1}`,
  items: [{ id: 1, itemType: i % 2 === 0 ? 'course' : 'product', itemId: 1, itemName: i % 2 === 0 ? '党建基础课' : '党徽徽章', price: 9900, quantity: 1 }],
  totalAmount: 9900 + i * 1000,
  payAmount: 9900 + i * 1000,
  status: (['pending', 'paid', 'verified', 'refunded', 'cancelled'] as const)[i % 5],
  payTime: i % 5 >= 1 ? '2026-05-01 12:00:00' : null,
  verifyTime: i % 5 === 2 ? '2026-05-01 14:00:00' : null,
  createdAt: `2026-05-01 ${String(8 + (i % 12)).padStart(2, '0')}:${String(i * 3 % 60).padStart(2, '0')}:00`,
}));

// ---------- 场地 ----------
const mockVenues: Venue[] = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  tenantId: (i % 3) + 1,
  tenantName: ['阳光社区', '红旗街道', '和平社区'][i % 3],
  name: ['多功能厅', '会议室A', '会议室B', '活动大厅', '培训教室', '户外广场', '图书阅览室', '舞蹈排练厅'][i],
  address: `${i + 1}楼${['左', '右', '中'][i % 3]}侧`,
  capacity: [100, 30, 20, 200, 50, 500, 40, 60][i],
  facilities: ['投影仪,音响,空调', '白板,电视,空调', '投影仪,白板', '舞台,灯光,音响', '电脑,投影仪', '无', '书架,空调', '镜子,把杆,音响'][i],
  cover: '',
  status: i < 6 ? 'available' : 'maintenance',
  timeSlots: [],
  createdAt: `2026-03-${String(i + 1).padStart(2, '0')} 10:00:00`,
}));

// ---------- 核销 ----------
const mockVerifications: Verification[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  orderId: i + 1,
  orderNo: `ORD20260501${String(i).padStart(4, '0')}`,
  qrCode: `QR-${i + 1}-${Date.now()}`,
  verifiedBy: (i % 3) + 1,
  verifiedByName: ['张三', '李四', '王五'][i % 3],
  verifiedAt: `2026-05-01 ${10 + i}:00:00`,
  status: (['verified', 'pending', 'expired'] as const)[i % 3],
}));

// ---------- 党群活动 ----------
const mockActivities: PartyActivity[] = [
  { id: 1, tenantId: 1, title: '2026年第二季度党员大会', type: 'meeting', description: '季度工作总结与部署', location: '三楼会议室', startTime: '2026-05-10 09:00:00', endTime: '2026-05-10 11:00:00', maxParticipants: 50, currentParticipants: 32, status: 'upcoming', createdAt: '2026-04-20' },
  { id: 2, tenantId: 1, title: '学习二十大精神专题党课', type: 'lesson', description: '深入学习党的二十大报告精神', location: '多功能厅', startTime: '2026-05-15 14:00:00', endTime: '2026-05-15 16:00:00', maxParticipants: 100, currentParticipants: 68, status: 'upcoming', createdAt: '2026-04-25' },
  { id: 3, tenantId: 1, title: '社区环保志愿服务', type: 'volunteer', description: '清理社区环境卫生', location: '社区广场', startTime: '2026-05-01 08:00:00', endTime: '2026-05-01 12:00:00', maxParticipants: 30, currentParticipants: 30, status: 'completed', createdAt: '2026-04-15' },
  { id: 4, tenantId: 1, title: '群众意见征集会', type: 'feedback', description: '收集居民意见建议', location: '一楼大厅', startTime: '2026-05-20 15:00:00', endTime: '2026-05-20 17:00:00', maxParticipants: 40, currentParticipants: 12, status: 'upcoming', createdAt: '2026-04-28' },
  { id: 5, tenantId: 2, title: '党员民主评议', type: 'meeting', description: '年度民主评议工作', location: '会议室A', startTime: '2026-05-08 09:00:00', endTime: '2026-05-08 11:30:00', maxParticipants: 30, currentParticipants: 25, status: 'upcoming', createdAt: '2026-04-18' },
  { id: 6, tenantId: 2, title: '关爱老人志愿活动', type: 'volunteer', description: '走访慰问社区独居老人', location: '社区各楼栋', startTime: '2026-05-12 09:00:00', endTime: '2026-05-12 12:00:00', maxParticipants: 20, currentParticipants: 18, status: 'upcoming', createdAt: '2026-04-22' },
];

// ---------- Dashboard ----------
const mockDashboard: DashboardStats = {
  totalRevenue: 1285600,
  totalOrders: 3842,
  activeTenants: 56,
  totalUsers: 12680,
  revenueTrend: Array.from({ length: 30 }, (_, i) => ({
    date: `2026-04-${String(i + 1).padStart(2, '0')}`,
    amount: Math.floor(Math.random() * 50000) + 10000,
  })),
  tenantRanking: [
    { tenantId: 1, tenantName: '阳光社区服务中心', revenue: 328000 },
    { tenantId: 2, tenantName: '红旗街道党群中心', revenue: 256000 },
    { tenantId: 3, tenantName: '和平社区活动中心', revenue: 198000 },
    { tenantId: 4, tenantName: '星光培训学校', revenue: 165000 },
    { tenantId: 5, tenantName: '蓝天志愿服务站', revenue: 142000 },
  ],
};

// ---------- 通用分页处理 ----------
function paginate<T>(list: T[], params: any): PageResult<T> {
  const pageNum = params?.pageNum || 1;
  const pageSize = params?.pageSize || 10;
  const start = (pageNum - 1) * pageSize;
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    pageNum,
    pageSize,
  };
}

// ---------- Mock API 路由表 ----------
export const mockApi: Record<string, (params?: any, data?: any) => any> = {
  // 认证
  'POST /auth/login': () => ({
    token: 'mock-jwt-token-' + Date.now(),
    user: {
      id: 1,
      username: 'admin',
      nickname: '超级管理员',
      avatar: '',
      phone: '13800000000',
      email: 'admin@saas.com',
      tenantId: null,
      roleId: 1,
      roleName: '超级管理员',
      roleCode: 'SUPER_ADMIN',
      status: 'active',
      createdAt: '2026-01-01',
    },
  }),
  'GET /auth/info': () => ({
    id: 1,
    username: 'admin',
    nickname: '超级管理员',
    avatar: '',
    phone: '13800000000',
    email: 'admin@saas.com',
    tenantId: null,
    roleId: 1,
    roleName: '超级管理员',
    roleCode: 'SUPER_ADMIN',
    status: 'active',
    createdAt: '2026-01-01',
  }),
  'POST /auth/logout': () => ({}),

  // 租户
  'GET /tenants': (params) => paginate(mockTenants, params),
  'POST /tenants': (_, data) => ({ id: 99, ...data, status: 'pending', createdAt: new Date().toISOString() }),
  'PUT /tenants/:id': (_, data) => ({ ...data }),
  'PUT /tenants/:id/status': (_, data) => data,
  'DELETE /tenants/:id': () => ({}),

  // 用户
  'GET /users': (params) => paginate(mockUsers, params),
  'POST /users': (_, data) => ({ id: 99, ...data, status: 'active', createdAt: new Date().toISOString() }),
  'PUT /users/:id': (_, data) => data,
  'POST /users/:id/reset-password': () => ({}),

  // 角色
  'GET /roles': () => mockRoles,
  'POST /roles': (_, data) => ({ id: 99, ...data, createdAt: new Date().toISOString() }),
  'PUT /roles/:id': (_, data) => data,
  'DELETE /roles/:id': () => ({}),

  // 课程
  'GET /courses': (params) => {
    let filtered = [...mockCourses];
    if (params?.title) filtered = filtered.filter((c) => c.title.includes(params.title));
    if (params?.category) filtered = filtered.filter((c) => c.category === params.category);
    if (params?.status) filtered = filtered.filter((c) => c.status === params.status);
    return paginate(filtered, params);
  },
  'POST /courses': (_, data) => ({ id: 99, ...data, status: 'draft', createdAt: new Date().toISOString() }),
  'PUT /courses/:id': (_, data) => data,
  'DELETE /courses/:id': () => ({}),
  'POST /courses/:id/publish': () => ({ message: '已发布' }),
  'POST /courses/:id/distribute': () => ({ message: '已下发' }),
  'POST /courses/:id/online': () => ({ message: '已上架' }),

  // 商品
  'GET /products': (params) => {
    let filtered = [...mockProducts];
    if (params?.name) filtered = filtered.filter((p) => p.name.includes(params.name));
    if (params?.status) filtered = filtered.filter((p) => p.status === params.status);
    return paginate(filtered, params);
  },
  'POST /products': (_, data) => ({ id: 99, ...data, status: 'on', createdAt: new Date().toISOString() }),
  'PUT /products/:id': (_, data) => data,
  'PUT /products/:id/status': (_, data) => data,
  'DELETE /products/:id': () => ({}),

  // 订单
  'GET /orders': (params) => {
    let filtered = [...mockOrders];
    if (params?.orderNo) filtered = filtered.filter((o) => o.orderNo.includes(params.orderNo));
    if (params?.status) filtered = filtered.filter((o) => o.status === params.status);
    return paginate(filtered, params);
  },
  'POST /orders/:id/refund': () => ({ message: '退款成功' }),
  'POST /orders/:id/cancel': () => ({ message: '已取消' }),
  'POST /orders/:id/verify-qr': (_, __, url: string) => {
    const id = url.match(/orders\/(\d+)/)?.[1];
    return { qrCode: `QR-${id}-${Date.now()}` };
  },

  // 场地
  'GET /venues': (params) => paginate(mockVenues, params),
  'POST /venues': (_, data) => ({ id: 99, ...data, status: 'available', timeSlots: [], createdAt: new Date().toISOString() }),
  'PUT /venues/:id': (_, data) => data,
  'DELETE /venues/:id': () => ({}),
  'GET /venues/:id/slots': () => [],
  'POST /venues/book': (_, data) => ({ id: 99, ...data, status: 'confirmed', createdAt: new Date().toISOString() }),
  'GET /venues/bookings': (params) => paginate([], params),

  // 核销
  'GET /verifications': (params) => paginate(mockVerifications, params),
  'POST /verifications/verify': () => ({
    id: 99, orderId: 1, orderNo: 'ORD-MOCK', qrCode: 'QR-MOCK',
    verifiedBy: 1, verifiedByName: '核销员', verifiedAt: new Date().toISOString(), status: 'verified',
  }),

  // 数据大盘
  'GET /dashboard/stats': () => mockDashboard,
  'GET /dashboard/tenant/:id': () => mockDashboard,

  // 党群
  'GET /party/activities': (params) => {
    let filtered = [...mockActivities];
    if (params?.type) filtered = filtered.filter((a) => a.type === params.type);
    if (params?.status) filtered = filtered.filter((a) => a.status === params.status);
    return paginate(filtered, params);
  },
  'POST /party/activities': (_, data) => ({ id: 99, ...data, currentParticipants: 0, status: 'upcoming', createdAt: new Date().toISOString() }),
  'PUT /party/activities/:id': (_, data) => data,
  'DELETE /party/activities/:id': () => ({}),
  'POST /party/activities/:id/checkin': () => ({ id: 99, userId: 1, userName: '用户', activityId: 1, activityTitle: '活动', hours: 2, checkInTime: new Date().toISOString() }),
  'GET /party/time-bank': (params) => paginate([], params),
};
