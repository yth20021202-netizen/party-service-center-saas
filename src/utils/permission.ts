// ============================================
// RBAC 权限工具函数
// ============================================
import type { SysPermission } from '@/types';

/** 从权限树中提取所有权限 code 列表 */
export function extractPermissionCodes(tree: SysPermission[]): string[] {
  const codes: string[] = [];
  const walk = (nodes: SysPermission[]) => {
    nodes.forEach((node) => {
      if (node.code) codes.push(node.code);
      if (node.children?.length) walk(node.children);
    });
  };
  walk(tree);
  return codes;
}

/** 根据角色过滤菜单树（只保留 type=menu 的节点） */
export function filterMenuTree(tree: SysPermission[], permissions: string[], isSuperAdmin: boolean): SysPermission[] {
  return tree
    .filter((node) => {
      if (isSuperAdmin) return node.type === 'menu';
      return node.type === 'menu' && permissions.includes(node.code);
    })
    .map((node) => ({
      ...node,
      children: node.children ? filterMenuTree(node.children, permissions, isSuperAdmin) : undefined,
    }))
    .sort((a, b) => a.sort - b.sort);
}

/** 判断当前角色是否有指定权限 */
export function checkPermission(userPermissions: string[], requiredCode: string, isSuperAdmin: boolean): boolean {
  if (isSuperAdmin) return true;
  return userPermissions.includes(requiredCode);
}

/** 角色层级枚举 */
export enum RoleLevel {
  SUPER_ADMIN = 'SUPER_ADMIN',    // S-总平台超级管理员
  PLATFORM_STAFF = 'PLATFORM_STAFF', // S-总平台员工
  ORG_ADMIN = 'ORG_ADMIN',        // B-机构管理员
  ORG_STAFF = 'ORG_STAFF',        // B-机构员工
}

/** 角色层级映射 */
export const ROLE_LEVEL_MAP: Record<string, { label: string; level: number }> = {
  SUPER_ADMIN: { label: '总平台管理员', level: 0 },
  PLATFORM_STAFF: { label: '平台员工', level: 1 },
  ORG_ADMIN: { label: '机构管理员', level: 2 },
  ORG_STAFF: { label: '机构员工', level: 3 },
};
