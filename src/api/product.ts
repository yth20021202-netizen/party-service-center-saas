// ============================================
// 商品管理 API
// ============================================
import { get, post, put, del } from './request';
import type { Product, ProductQuery, PageResult } from '@/types';

/** 商品列表 */
export const getProductList = (params: ProductQuery) =>
  get<PageResult<Product>>('/products', params);

/** 商品详情 */
export const getProductDetail = (id: number) =>
  get<Product>(`/products/${id}`);

/** 创建商品 */
export const createProduct = (data: Partial<Product>) =>
  post<Product>('/products', data);

/** 更新商品 */
export const updateProduct = (id: number, data: Partial<Product>) =>
  put<Product>(`/products/${id}`, data);

/** 上架/下架 */
export const toggleProductStatus = (id: number, status: 'on' | 'off') =>
  put(`/products/${id}/status`, { status });

/** 删除商品 */
export const deleteProduct = (id: number) =>
  del(`/products/${id}`);
