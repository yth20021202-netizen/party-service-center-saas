// ============================================
// 场地管理 API
// ============================================
import { get, post, put, del } from './request';
import type { Venue, VenueQuery, VenueBooking, PageResult } from '@/types';

/** 场地列表 */
export const getVenueList = (params: VenueQuery) =>
  get<PageResult<Venue>>('/venues', params);

/** 场地详情 */
export const getVenueDetail = (id: number) =>
  get<Venue>(`/venues/${id}`);

/** 创建场地 */
export const createVenue = (data: Partial<Venue>) =>
  post<Venue>('/venues', data);

/** 更新场地 */
export const updateVenue = (id: number, data: Partial<Venue>) =>
  put<Venue>(`/venues/${id}`, data);

/** 删除场地 */
export const deleteVenue = (id: number) =>
  del(`/venues/${id}`);

/** 获取场地时段（预约日历） */
export const getVenueTimeSlots = (venueId: number, date: string) =>
  get<Venue['timeSlots']>(`/venues/${venueId}/slots`, { date });

/** 预约场地 */
export const bookVenue = (data: { venueId: number; date: string; startTime: string; endTime: string }) =>
  post<VenueBooking>('/venues/book', data);

/** 预约列表 */
export const getBookingList = (params: { venueId?: number; date?: string; status?: string } & { pageNum?: number; pageSize?: number }) =>
  get<PageResult<VenueBooking>>('/venues/bookings', params);
