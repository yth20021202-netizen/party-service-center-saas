// ============================================
// 登录页
// ============================================
import React, { useState } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { login, getUserInfo } from '@/api/auth';

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setToken, setUser } = useAuthStore();

  const onFinish = async (values: { username: string; password: string }) => {
    setLoading(true);
    try {
      const res = await login(values);
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      if (user.tenantId) {
        localStorage.setItem('tenantId', String(user.tenantId));
      }
      setToken(token);
      setUser(user as any);
      // Mock 模式下手动设置权限（真实环境由 /auth/info 返回）
      const { setPermissions, setMenuTree } = useAuthStore.getState();
      if ((user as any).roleCode === 'SUPER_ADMIN') {
        setPermissions(['*']);
      }
      message.success('登录成功');
      navigate('/');
    } catch {
      // 错误已在拦截器中处理
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-96 shadow-lg rounded-xl" bordered={false}>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">党群服务中心</h1>
          <p className="text-gray-400 mt-2">SaaS 综合服务平台</p>
        </div>

        <Form
          name="login"
          size="large"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input prefix={<UserOutlined />} placeholder="用户名" />
          </Form.Item>

          <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              登录
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center text-xs text-gray-400">
          超级管理员：admin / admin123
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
