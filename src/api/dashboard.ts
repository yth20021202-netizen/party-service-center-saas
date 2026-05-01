// ============================================
// 数据大盘 API
// ============================================
import { get } from './request';
import type { DashboardStats } from '@/types';

/** 平台总览数据 */
export const getDashboardStats = () =>
  get<DashboardStats>('/dashboard/stats');

/** 机构级数据 */
export const getTenantDashboard = (tenantId: number) =>
  get<DashboardStats>(`/dashboard/tenant/${tenantId}`);
