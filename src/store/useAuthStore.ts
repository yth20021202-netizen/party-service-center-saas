// ============================================
// Zustand 全局状态管理 - 用户 & 权限
// ============================================
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SysUser, SysPermission } from '@/types';

interface AuthState {
  token: string | null;
  user: SysUser | null;
  permissions: string[];
  menuTree: SysPermission[];
  isSuperAdmin: boolean;

  setToken: (token: string) => void;
  setUser: (user: SysUser) => void;
  setPermissions: (permissions: string[]) => void;
  setMenuTree: (menuTree: SysPermission[]) => void;
  hasPermission: (code: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      permissions: [],
      menuTree: [],
      isSuperAdmin: false,

      setToken: (token) => set({ token }),
      setUser: (user) =>
        set({
          user,
          isSuperAdmin: user.roleCode === 'SUPER_ADMIN',
        }),
      setPermissions: (permissions) => set({ permissions }),
      setMenuTree: (menuTree) => set({ menuTree }),

      hasPermission: (code: string) => {
        const state = get();
        if (state.isSuperAdmin) return true;
        return state.permissions.includes(code);
      },

      logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('tenantId');
        set({
          token: null,
          user: null,
          permissions: [],
          menuTree: [],
          isSuperAdmin: false,
        });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        permissions: state.permissions,
        menuTree: state.menuTree,
        isSuperAdmin: state.isSuperAdmin,
      }),
    },
  ),
);
