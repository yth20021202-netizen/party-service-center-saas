// ============================================
// 认证相关 API
// ============================================
import { get, post } from './request';
import type { LoginForm, LoginResult, SysUser } from '@/types';

/** 登录 */
export const login = (data: LoginForm) => post<LoginResult>('/auth/login', data);

/** 获取当前用户信息 */
export const getUserInfo = () => get<SysUser>('/auth/info');

/** 退出登录 */
export const logout = () => post('/auth/logout');

/** 修改密码 */
export const changePassword = (data: { oldPassword: string; newPassword: string }) =>
  post('/auth/change-password', data);
