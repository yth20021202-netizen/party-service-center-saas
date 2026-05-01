// ============================================
// Axios 实例封装 - 网络基座
// 支持 Mock 模式：后端不可用时自动走 Mock 数据
// ============================================
import axios, { type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { message } from 'antd';
import type { ApiResponse } from '@/types';
import { mockApi } from './mock';

// ---------- Mock 匹配器 ----------
function matchMock(method: string, url: string, data?: any): any | null {
  // 精确匹配：METHOD /path
  const exactKey = `${method} ${url}`;
  if (mockApi[exactKey]) return mockApi[exactKey]({}, data);

  // 带参数的路径匹配：/users/:id → /users/123
  for (const key of Object.keys(mockApi)) {
    const [keyMethod, keyPath] = key.split(' ');
    if (keyMethod !== method) continue;
    const keyParts = keyPath.split('/');
    const urlParts = url.split('/');
    if (keyParts.length !== urlParts.length) continue;
    let match = true;
    const params: Record<string, string> = {};
    for (let i = 0; i < keyParts.length; i++) {
      if (keyParts[i].startsWith(':')) {
        params[keyParts[i].slice(1)] = urlParts[i];
      } else if (keyParts[i] !== urlParts[i]) {
        match = false;
        break;
      }
    }
    if (match) return mockApi[key](params, data);
  }
  return null;
}

const request = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// ---------- 请求拦截器：自动携带 Token + Mock 拦截 ----------
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    const tenantId = localStorage.getItem('tenantId');
    if (tenantId && config.headers) {
      config.headers['X-Tenant-Id'] = tenantId;
    }

    // Mock 拦截：标记请求以便响应拦截器处理
    const method = (config.method || 'get').toUpperCase();
    const url = (config.url || '').replace(/^\//, '');
    const mockResult = matchMock(method, url, config.data);
    if (mockResult !== null) {
      (config as any).__mock = mockResult;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ---------- 响应拦截器：Mock 优先 + 统一错误处理 ----------
request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    // Mock 命中：直接返回 mock 数据
    if ((response.config as any).__mock !== undefined) {
      return { ...response, data: { code: 0, message: 'ok', data: (response.config as any).__mock } } as any;
    }

    const { data } = response;
    if (data.code !== 0 && data.code !== 200) {
      message.error(data.message || '请求失败');
      return Promise.reject(new Error(data.message));
    }
    return response;
  },
  (error) => {
    // 网络错误时尝试走 Mock
    if (error.config && (error.config as any).__mock !== undefined) {
      const mockData = (error.config as any).__mock;
      return Promise.resolve({ data: { code: 0, message: 'ok', data: mockData }, config: error.config } as any);
    }

    if (error.response) {
      const { status } = error.response;
      switch (status) {
        case 401:
          message.error('登录已过期，请重新登录');
          localStorage.removeItem('token');
          localStorage.removeItem('userInfo');
          window.location.href = '/login';
          break;
        case 403:
          message.error('无权限访问');
          break;
        case 500:
          message.error('服务器异常');
          break;
        default:
          message.error(error.response.data?.message || '请求失败');
      }
    } else {
      // 网络不通但没命中 Mock —— 静默处理（Mock 模式下正常）
      console.warn('[Mock] 网络不可用且无 Mock 匹配:', error.config?.url);
    }
    return Promise.reject(error);
  },
);

// ---------- 通用请求方法（Mock 优先） ----------
function tryMock<T>(method: string, url: string, data?: any): ApiResponse<T> | null {
  const result = matchMock(method, url, data);
  if (result !== null) {
    return { code: 0, message: 'ok', data: result } as ApiResponse<T>;
  }
  return null;
}

export function get<T = any>(url: string, params?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
  const mock = tryMock<T>('GET', url, params);
  if (mock) return Promise.resolve(mock);
  return request.get(url, { params, ...config }).then((res) => res.data);
}

export function post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
  const mock = tryMock<T>('POST', url, data);
  if (mock) return Promise.resolve(mock);
  return request.post(url, data, config).then((res) => res.data);
}

export function put<T = any>(url: string, data?: any): Promise<ApiResponse<T>> {
  const mock = tryMock<T>('PUT', url, data);
  if (mock) return Promise.resolve(mock);
  return request.put(url, data).then((res) => res.data);
}

export function del<T = any>(url: string, params?: any): Promise<ApiResponse<T>> {
  const mock = tryMock<T>('DELETE', url, params);
  if (mock) return Promise.resolve(mock);
  return request.delete(url, { params }).then((res) => res.data);
}

export default request;
