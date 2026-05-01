// ============================================
// 菜单配置 - 静态菜单数据（根据权限动态过滤）
// ============================================
import type { SysPermission } from '@/types';

/** 静态菜单树（前端定义，与后端权限码对齐） */
export const staticMenuTree: SysPermission[] = [
  {
    id: 1,
    parentId: 0,
    name: '数据大盘',
    code: 'dashboard',
    type: 'menu',
    path: '/dashboard',
    icon: 'DashboardOutlined',
    sort: 0,
  },
  {
    id: 10,
    parentId: 0,
    name: '系统管理',
    code: 'system',
    type: 'menu',
    path: '',
    icon: 'SettingOutlined',
    sort: 10,
    children: [
      { id: 11, parentId: 10, name: '租户管理', code: 'tenant:manage', type: 'menu', path: '/tenant', icon: 'BankOutlined', sort: 1 },
      { id: 12, parentId: 10, name: '用户管理', code: 'user:manage', type: 'menu', path: '/user', icon: 'UserOutlined', sort: 2 },
      { id: 13, parentId: 10, name: '角色管理', code: 'role:manage', type: 'menu', path: '/role', icon: 'SafetyOutlined', sort: 3 },
    ],
  },
  {
    id: 20,
    parentId: 0,
    name: '资源管理',
    code: 'resource',
    type: 'menu',
    path: '',
    icon: 'AppstoreOutlined',
    sort: 20,
    children: [
      { id: 21, parentId: 20, name: '课程管理', code: 'course:manage', type: 'menu', path: '/course', icon: 'ReadOutlined', sort: 1 },
      { id: 22, parentId: 20, name: '商品管理', code: 'product:manage', type: 'menu', path: '/product', icon: 'ShoppingOutlined', sort: 2 },
    ],
  },
  {
    id: 30,
    parentId: 0,
    name: '交易管理',
    code: 'trade',
    type: 'menu',
    path: '',
    icon: 'TransactionOutlined',
    sort: 30,
    children: [
      { id: 31, parentId: 30, name: '订单管理', code: 'order:manage', type: 'menu', path: '/order', icon: 'FileTextOutlined', sort: 1 },
      { id: 32, parentId: 30, name: '核销管理', code: 'verify:manage', type: 'menu', path: '/verification', icon: 'QrcodeOutlined', sort: 2 },
    ],
  },
  {
    id: 40,
    parentId: 0,
    name: '场地管理',
    code: 'venue',
    type: 'menu',
    path: '',
    icon: 'HomeOutlined',
    sort: 40,
    children: [
      { id: 41, parentId: 40, name: '场地列表', code: 'venue:manage', type: 'menu', path: '/venue', icon: 'EnvironmentOutlined', sort: 1 },
    ],
  },
  {
    id: 50,
    parentId: 0,
    name: '数据统计',
    code: 'analytics',
    type: 'menu',
    path: '/analytics',
    icon: 'BarChartOutlined',
    sort: 50,
  },
  {
    id: 60,
    parentId: 0,
    name: '党群服务',
    code: 'party',
    type: 'menu',
    path: '',
    icon: 'HeartOutlined',
    sort: 60,
    children: [
      { id: 61, parentId: 60, name: '活动管理', code: 'party:activity', type: 'menu', path: '/party', icon: 'CalendarOutlined', sort: 1 },
    ],
  },
];
