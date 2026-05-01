// ============================================
// 用户管理 API
// ============================================
import { get, post, put, del } from './request';
import type { SysUser, PageQuery, PageResult } from '@/types';

interface UserQuery extends PageQuery {
  username?: string;
  nickname?: string;
  roleId?: number;
  status?: string;
}

/** 用户列表 */
export const getUserList = (params: UserQuery) =>
  get<PageResult<SysUser>>('/users', params);

/** 用户详情 */
export const getUserDetail = (id: number) =>
  get<SysUser>(`/users/${id}`);

/** 创建用户 */
export const createUser = (data: Partial<SysUser> & { password?: string }) =>
  post<SysUser>('/users', data);

/** 更新用户 */
export const updateUser = (id: number, data: Partial<SysUser>) =>
  put<SysUser>(`/users/${id}`, data);

/** 重置密码 */
export const resetUserPassword = (id: number) =>
  post(`/users/${id}/reset-password`);

/** 启用/停用用户 */
export const toggleUserStatus = (id: number, status: 'active' | 'disabled') =>
  put(`/users/${id}/status`, { status });

/** 删除用户 */
export const deleteUser = (id: number) =>
  del(`/users/${id}`);
