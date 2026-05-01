// ============================================
// 通用工具函数
// ============================================
import dayjs from 'dayjs';

/** 格式化金额（分 → 元） */
export function formatMoney(cents: number): string {
  return `¥${(cents / 100).toFixed(2)}`;
}

/** 格式化日期 */
export function formatDate(date: string | Date, format = 'YYYY-MM-DD HH:mm:ss'): string {
  return dayjs(date).format(format);
}

/** 生成订单号 */
export function generateOrderNo(prefix = 'ORD'): string {
  const now = dayjs().format('YYYYMMDDHHmmss');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}${now}${random}`;
}

/** 防抖 */
export function debounce<T extends (...args: any[]) => any>(fn: T, delay = 300): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: any[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  }) as T;
}

/** 状态标签颜色映射 */
export const STATUS_COLOR_MAP: Record<string, string> = {
  active: 'green',
  disabled: 'red',
  pending: 'orange',
  draft: 'default',
  published: 'blue',
  offline: 'default',
  on: 'green',
  off: 'red',
  paid: 'blue',
  verified: 'green',
  refunded: 'red',
  cancelled: 'default',
  available: 'green',
  booked: 'blue',
  locked: 'orange',
  upcoming: 'blue',
  ongoing: 'green',
  completed: 'default',
};

/** 状态中文映射 */
export const STATUS_LABEL_MAP: Record<string, string> = {
  active: '正常',
  disabled: '已停用',
  pending: '待审核',
  draft: '草稿',
  published: '已发布',
  offline: '已下线',
  on: '上架',
  off: '下架',
  pending: '待支付',
  paid: '已支付',
  verified: '已核销',
  refunded: '已退款',
  cancelled: '已取消',
  available: '可用',
  booked: '已预约',
  maintenance: '维护中',
  upcoming: '未开始',
  ongoing: '进行中',
  completed: '已结束',
};

/** 租户状态中文映射 */
export const TENANT_STATUS_LABEL: Record<string, string> = {
  active: '正常运营',
  disabled: '已封禁',
  pending: '待审核',
};
