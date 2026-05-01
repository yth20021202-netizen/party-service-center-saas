// ============================================
// 路由配置 - 按角色动态渲染
// ============================================
import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { Spin } from 'antd';
import MainLayout from '@/layouts/MainLayout';

// 懒加载页面
const Login = lazy(() => import('@/views/login'));
const Dashboard = lazy(() => import('@/views/dashboard'));
const TenantList = lazy(() => import('@/views/tenant'));
const UserList = lazy(() => import('@/views/user'));
const RoleList = lazy(() => import('@/views/role'));
const CourseList = lazy(() => import('@/views/course'));
const ProductList = lazy(() => import('@/views/product'));
const OrderList = lazy(() => import('@/views/order'));
const VenueList = lazy(() => import('@/views/venue'));
const VerificationList = lazy(() => import('@/views/verification'));
const Analytics = lazy(() => import('@/views/analytics'));
const PartyActivity = lazy(() => import('@/views/party'));

const LazyWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<div className="flex items-center justify-center h-64"><Spin size="large" /></div>}>
    {children}
  </Suspense>
);

// 路由守卫
function AuthGuard() {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return <Outlet />;
}

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LazyWrapper><Login /></LazyWrapper>,
  },
  {
    path: '/',
    element: <AuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: 'dashboard', element: <LazyWrapper><Dashboard /></LazyWrapper> },
          { path: 'tenant', element: <LazyWrapper><TenantList /></LazyWrapper> },
          { path: 'user', element: <LazyWrapper><UserList /></LazyWrapper> },
          { path: 'role', element: <LazyWrapper><RoleList /></LazyWrapper> },
          { path: 'course', element: <LazyWrapper><CourseList /></LazyWrapper> },
          { path: 'product', element: <LazyWrapper><ProductList /></LazyWrapper> },
          { path: 'order', element: <LazyWrapper><OrderList /></LazyWrapper> },
          { path: 'venue', element: <LazyWrapper><VenueList /></LazyWrapper> },
          { path: 'verification', element: <LazyWrapper><VerificationList /></LazyWrapper> },
          { path: 'analytics', element: <LazyWrapper><Analytics /></LazyWrapper> },
          { path: 'party', element: <LazyWrapper><PartyActivity /></LazyWrapper> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);

export default router;
