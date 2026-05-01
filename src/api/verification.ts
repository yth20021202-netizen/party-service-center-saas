// ============================================
// 核销管理 API
// ============================================
import { get, post } from './request';
import type { Verification, PageQuery, PageResult } from '@/types';

/** 核销记录列表 */
export const getVerificationList = (params: PageQuery & { status?: string }) =>
  get<PageResult<Verification>>('/verifications', params);

/** 扫码核销 */
export const verifyByQrCode = (qrCode: string) =>
  post<Verification>('/verifications/verify', { qrCode });

/** 获取核销详情 */
export const getVerificationDetail = (id: number) =>
  get<Verification>(`/verifications/${id}`);
