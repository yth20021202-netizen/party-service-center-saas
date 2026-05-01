// ============================================
// 全局类型定义 - 按模块分离
// ============================================

// ---------- 通用 ----------
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

export interface PageResult<T = any> {
  list: T[];
  total: number;
  pageNum: number;
  pageSize: number;
}

export interface PageQuery {
  pageNum?: number;
  pageSize?: number;
}

// ---------- 租户 / 机构 ----------
export interface Tenant {
  id: number;
  name: string;
  contactName: string;
  contactPhone: string;
  address: string;
  businessLicense: string;
  status: 'active' | 'disabled' | 'pending';
  createdAt: string;
  updatedAt: string;
}

export interface TenantQuery extends PageQuery {
  name?: string;
  status?: string;
}

// ---------- 用户 ----------
export interface SysUser {
  id: number;
  username: string;
  nickname: string;
  avatar: string;
  phone: string;
  email: string;
  tenantId: number | null;
  roleId: number;
  roleName: string;
  status: 'active' | 'disabled';
  createdAt: string;
}

export interface LoginForm {
  username: string;
  password: string;
  tenantId?: number;
}

export interface LoginResult {
  token: string;
  user: SysUser;
}

// ---------- 角色 / 权限 ----------
export interface SysRole {
  id: number;
  name: string;
  code: string;
  description: string;
  tenantId: number | null;
  permissions: string[];
  createdAt: string;
}

export interface SysPermission {
  id: number;
  parentId: number;
  name: string;
  code: string;
  type: 'menu' | 'button' | 'api';
  path: string;
  icon: string;
  sort: number;
  children?: SysPermission[];
}

// ---------- 课程 ----------
export interface Course {
  id: number;
  tenantId: number;
  tenantName: string;
  title: string;
  cover: string;
  description: string;
  category: string;
  price: number;
  status: 'draft' | 'published' | 'offline';
  isPublic: boolean;
  createdAt: string;
}

export interface CourseQuery extends PageQuery {
  title?: string;
  category?: string;
  status?: string;
  isPublic?: boolean;
}

// ---------- 商品 ----------
export interface Product {
  id: number;
  tenantId: number;
  tenantName: string;
  name: string;
  cover: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  status: 'on' | 'off';
  createdAt: string;
}

export interface ProductQuery extends PageQuery {
  name?: string;
  category?: string;
  status?: string;
}

// ---------- 订单 ----------
export interface Order {
  id: number;
  orderNo: string;
  tenantId: number;
  tenantName: string;
  userId: number;
  userName: string;
  items: OrderItem[];
  totalAmount: number;
  payAmount: number;
  status: 'pending' | 'paid' | 'verified' | 'refunded' | 'cancelled';
  payTime: string | null;
  verifyTime: string | null;
  createdAt: string;
}

export interface OrderItem {
  id: number;
  itemType: 'course' | 'product';
  itemId: number;
  itemName: string;
  price: number;
  quantity: number;
}

export interface OrderQuery extends PageQuery {
  orderNo?: string;
  status?: string;
  tenantId?: number;
}

// ---------- 场地 ----------
export interface Venue {
  id: number;
  tenantId: number;
  tenantName: string;
  name: string;
  address: string;
  capacity: number;
  facilities: string;
  cover: string;
  status: 'available' | 'maintenance';
  timeSlots: VenueTimeSlot[];
  createdAt: string;
}

export interface VenueTimeSlot {
  id: number;
  venueId: number;
  date: string;
  startTime: string;
  endTime: string;
  status: 'available' | 'booked' | 'locked';
  orderId: number | null;
}

export interface VenueQuery extends PageQuery {
  name?: string;
  status?: string;
}

export interface VenueBooking {
  id: number;
  venueId: number;
  venueName: string;
  userId: number;
  userName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

// ---------- 核销 ----------
export interface Verification {
  id: number;
  orderId: number;
  orderNo: string;
  qrCode: string;
  verifiedBy: number;
  verifiedByName: string;
  verifiedAt: string;
  status: 'pending' | 'verified' | 'expired';
}

// ---------- 党群特色 ----------
export interface PartyActivity {
  id: number;
  tenantId: number;
  title: string;
  type: 'meeting' | 'lesson' | 'volunteer' | 'feedback';
  description: string;
  location: string;
  startTime: string;
  endTime: string;
  maxParticipants: number;
  currentParticipants: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface TimeBankRecord {
  id: number;
  userId: number;
  userName: string;
  activityId: number;
  activityTitle: string;
  hours: number;
  checkInTime: string;
}

// ---------- 数据大盘 ----------
export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  activeTenants: number;
  totalUsers: number;
  revenueTrend: { date: string; amount: number }[];
  tenantRanking: { tenantId: number; tenantName: string; revenue: number }[];
}
