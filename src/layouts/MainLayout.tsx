// ============================================
// 主布局 - 侧边栏 + Header + 内容区
// ============================================
import React, { useState, useMemo } from 'react';
import { Layout, Menu, Avatar, Dropdown, Space, theme, Button } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  DashboardOutlined,
  BankOutlined,
  SafetyOutlined,
  AppstoreOutlined,
  ReadOutlined,
  ShoppingOutlined,
  TransactionOutlined,
  FileTextOutlined,
  QrcodeOutlined,
  HomeOutlined,
  EnvironmentOutlined,
  BarChartOutlined,
  HeartOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { filterMenuTree } from '@/utils/permission';
import { staticMenuTree } from '@/router/menuConfig';
import type { MenuProps } from 'antd';

const { Header, Sider, Content } = Layout;

// 图标映射
const iconMap: Record<string, React.ReactNode> = {
  DashboardOutlined: <DashboardOutlined />,
  SettingOutlined: <SettingOutlined />,
  BankOutlined: <BankOutlined />,
  UserOutlined: <UserOutlined />,
  SafetyOutlined: <SafetyOutlined />,
  AppstoreOutlined: <AppstoreOutlined />,
  ReadOutlined: <ReadOutlined />,
  ShoppingOutlined: <ShoppingOutlined />,
  TransactionOutlined: <TransactionOutlined />,
  FileTextOutlined: <FileTextOutlined />,
  QrcodeOutlined: <QrcodeOutlined />,
  HomeOutlined: <HomeOutlined />,
  EnvironmentOutlined: <EnvironmentOutlined />,
  BarChartOutlined: <BarChartOutlined />,
  HeartOutlined: <HeartOutlined />,
  CalendarOutlined: <CalendarOutlined />,
};

/** 将权限菜单树转换为 Ant Design Menu items */
function buildMenuItems(tree: typeof staticMenuTree): MenuProps['items'] {
  return tree.map((node) => {
    const icon = iconMap[node.icon] || null;
    if (node.children?.length) {
      return {
        key: node.code,
        icon,
        label: node.name,
        children: buildMenuItems(node.children),
      };
    }
    return {
      key: node.path || node.code,
      icon,
      label: node.name,
    };
  });
}

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, permissions, isSuperAdmin, logout } = useAuthStore();
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

  // 根据权限过滤菜单
  const menuItems = useMemo(() => {
    const filtered = filterMenuTree(staticMenuTree, permissions, isSuperAdmin);
    return buildMenuItems(filtered);
  }, [permissions, isSuperAdmin]);

  // 当前选中菜单
  const selectedKeys = useMemo(() => {
    return [location.pathname];
  }, [location.pathname]);

  // 当前展开菜单
  const openKeys = useMemo(() => {
    const path = location.pathname;
    const keys: string[] = [];
    staticMenuTree.forEach((node) => {
      if (node.children?.some((c) => c.path === path)) {
        keys.push(node.code);
      }
    });
    return keys;
  }, [location.pathname]);

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key.startsWith('/')) {
      navigate(key);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '设置',
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
    },
  ];

  const handleUserMenu: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') handleLogout();
  };

  return (
    <Layout className="min-h-screen">
      {/* 侧边栏 */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          background: '#001529',
        }}
      >
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4">
          <div className="text-white text-lg font-bold truncate">
            {collapsed ? '党群' : '党群服务中心 SaaS'}
          </div>
        </div>

        {/* 导航菜单 */}
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={selectedKeys}
          defaultOpenKeys={openKeys}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>

      {/* 主内容区 */}
      <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: 'margin-left 0.2s' }}>
        {/* 顶部 Header */}
        <Header
          style={{
            padding: '0 24px',
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            position: 'sticky',
            top: 0,
            zIndex: 10,
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: 16 }}
          />

          <Space size={16}>
            <span className="text-gray-600 text-sm">
              {user?.nickname || user?.username}
              {user?.roleName && (
                <span className="ml-2 text-xs text-gray-400">({user.roleName})</span>
              )}
            </span>
            <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenu }} placement="bottomRight">
              <Avatar
                size={36}
                src={user?.avatar}
                icon={<UserOutlined />}
                className="cursor-pointer"
              />
            </Dropdown>
          </Space>
        </Header>

        {/* 内容区 */}
        <Content
          className="m-4 p-6"
          style={{
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            minHeight: 'calc(100vh - 112px)',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
