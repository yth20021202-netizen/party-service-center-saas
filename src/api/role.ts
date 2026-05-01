// ============================================
// 角色权限 API
// ============================================
import { get, post, put, del } from './request';
import type { SysRole, SysPermission } from '@/types';

/** 角色列表 */
export const getRoleList = (params?: { tenantId?: number }) =>
  get<SysRole[]>('/roles', params);

/** 创建角色 */
export const createRole = (data: Partial<SysRole>) =>
  post<SysRole>('/roles', data);

/** 更新角色 */
export const updateRole = (id: number, data: Partial<SysRole>) =>
  put<SysRole>(`/roles/${id}`, data);

/** 删除角色 */
export const deleteRole = (id: number) =>
  del(`/roles/${id}`);

/** 权限树 */
export const getPermissionTree = () =>
  get<SysPermission[]>('/permissions/tree');

/** 更新角色权限 */
export const updateRolePermissions = (roleId: number, permissionIds: number[]) =>
  post(`/roles/${roleId}/permissions`, { permissionIds });
