// ============================================
// 课程管理 API
// ============================================
import { get, post, put, del } from './request';
import type { Course, CourseQuery, PageResult } from '@/types';

/** 课程列表 */
export const getCourseList = (params: CourseQuery) =>
  get<PageResult<Course>>('/courses', params);

/** 课程详情 */
export const getCourseDetail = (id: number) =>
  get<Course>(`/courses/${id}`);

/** 创建课程 */
export const createCourse = (data: Partial<Course>) =>
  post<Course>('/courses', data);

/** 更新课程 */
export const updateCourse = (id: number, data: Partial<Course>) =>
  put<Course>(`/courses/${id}`, data);

/** 删除课程 */
export const deleteCourse = (id: number) =>
  del(`/courses/${id}`);

/** 发布课程（平台公共库） */
export const publishCourse = (id: number) =>
  post(`/courses/${id}/publish`);

/** 下发课程到机构 */
export const distributeCourse = (courseId: number, tenantIds: number[]) =>
  post(`/courses/${courseId}/distribute`, { tenantIds });

/** 机构上架课程 */
export const onlineCourse = (id: number) =>
  post(`/courses/${id}/online`);
