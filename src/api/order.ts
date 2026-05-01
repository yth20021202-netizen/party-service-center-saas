// ============================================
// 订单管理 API
// ============================================
import { get, post, put } from './request';
import type { Order, OrderQuery, PageResult } from '@/types';

/** 订单列表 */
export const getOrderList = (params: OrderQuery) =>
  get<PageResult<Order>>('/orders', params);

/** 订单详情 */
export const getOrderDetail = (id: number) =>
  get<Order>(`/orders/${id}`);

/** 发起退款 */
export const refundOrder = (id: number, reason: string) =>
  post(`/orders/${id}/refund`, { reason });

/** 取消订单 */
export const cancelOrder = (id: number) =>
  post(`/orders/${id}/cancel`);

/** 生成核销二维码 */
export const generateVerifyQr = (orderId: number) =>
  post<{ qrCode: string }>(`/orders/${orderId}/verify-qr`);
