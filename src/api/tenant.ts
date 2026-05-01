// ============================================
// 租户管理 API
// ============================================
import { get, post, put, del } from './request';
import type { Tenant, TenantQuery, PageResult } from '@/types';

/** 租户列表 */
export const getTenantList = (params: TenantQuery) =>
  get<PageResult<Tenant>>('/tenants', params);

/** 租户详情 */
export const getTenantDetail = (id: number) =>
  get<Tenant>(`/tenants/${id}`);

/** 创建租户 */
export const createTenant = (data: Partial<Tenant>) =>
  post<Tenant>('/tenants', data);

/** 更新租户 */
export const updateTenant = (id: number, data: Partial<Tenant>) =>
  put<Tenant>(`/tenants/${id}`, data);

/** 启用/停用租户 */
export const toggleTenantStatus = (id: number, status: 'active' | 'disabled') =>
  put(`/tenants/${id}/status`, { status });

/** 删除租户 */
export const deleteTenant = (id: number) =>
  del(`/tenants/${id}`);
