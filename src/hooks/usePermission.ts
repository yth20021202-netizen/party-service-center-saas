// ============================================
// 权限守卫 Hook
// ============================================
import { useAuthStore } from '@/store/useAuthStore';

/** 检查当前用户是否拥有指定权限 */
export function usePermission(code: string): boolean {
  const { permissions, isSuperAdmin } = useAuthStore();
  if (isSuperAdmin) return true;
  return permissions.includes(code);
}

/** 批量权限检查 */
export function usePermissions(codes: string[]): Record<string, boolean> {
  const { permissions, isSuperAdmin } = useAuthStore();
  const result: Record<string, boolean> = {};
  codes.forEach((code) => {
    result[code] = isSuperAdmin || permissions.includes(code);
  });
  return result;
}
