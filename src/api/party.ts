// ============================================
// 党群特色服务 API
// ============================================
import { get, post, put, del } from './request';
import type { PartyActivity, TimeBankRecord, PageQuery, PageResult } from '@/types';

/** 活动列表 */
export const getActivityList = (params: PageQuery & { type?: string; status?: string }) =>
  get<PageResult<PartyActivity>>('/party/activities', params);

/** 活动详情 */
export const getActivityDetail = (id: number) =>
  get<PartyActivity>(`/party/activities/${id}`);

/** 创建活动 */
export const createActivity = (data: Partial<PartyActivity>) =>
  post<PartyActivity>('/party/activities', data);

/** 更新活动 */
export const updateActivity = (id: number, data: Partial<PartyActivity>) =>
  put<PartyActivity>(`/party/activities/${id}`, data);

/** 删除活动 */
export const deleteActivity = (id: number) =>
  del(`/party/activities/${id}`);

/** 签到（时间银行） */
export const checkInActivity = (activityId: number) =>
  post<TimeBankRecord>(`/party/activities/${activityId}/checkin`);

/** 时间银行记录 */
export const getTimeBankRecords = (params: PageQuery & { userId?: number }) =>
  get<PageResult<TimeBankRecord>>('/party/time-bank', params);
