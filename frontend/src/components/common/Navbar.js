import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Avatar,
  Button,
  Drawer,
  Dropdown,
  Grid,
  Layout,
  Menu,
  Space,
  Typography,
} from 'antd';
import {
  AppstoreOutlined,
  DashboardOutlined,
  LoginOutlined,
  LogoutOutlined,
  MenuOutlined,
  PlusCircleOutlined,
  SearchOutlined,
  SolutionOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';

const { Header } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDrawerOpen(false);
    navigate('/');
  };

  const navItems = [
    {
      key: '/jobs',
      icon: <SearchOutlined />,
      label: <Link to="/jobs">Browse Jobs</Link>,
    },
    ...(user?.role === 'employer'
      ? [
          {
            key: '/employer/dashboard',
            icon: <DashboardOutlined />,
            label: <Link to="/employer/dashboard">Dashboard</Link>,
          },
          {
            key: '/employer/post-job',
            icon: <PlusCircleOutlined />,
            label: <Link to="/employer/post-job">Post Job</Link>,
          },
        ]
      : user
      ? [
          {
            key: '/dashboard',
            icon: <AppstoreOutlined />,
            label: <Link to="/dashboard">My Applications</Link>,
          },
        ]
      : []),
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: <Link to="/profile">Profile</Link>,
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
      onClick: handleLogout,
    },
  ];

  const isMobile = !screens.md;

  return (
    <Header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#ffffff',
        borderBottom: '1px solid #f0f0f0',
        padding: '0 24px',
        height: 64,
        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 32, flex: 1 }}>
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
          }}
        >
          <Avatar
            size={36}
            icon={<SolutionOutlined />}
            style={{ backgroundColor: '#1677ff' }}
          />
          <Text strong style={{ fontSize: 18, color: '#111827', letterSpacing: -0.3 }}>
            JobPortal
          </Text>
        </Link>

        {!isMobile && (
          <Menu
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={navItems}
            style={{
              flex: 1,
              borderBottom: 'none',
              background: 'transparent',
              minWidth: 0,
            }}
          />
        )}
      </div>

      {!isMobile ? (
        <Space size="middle">
          {!user ? (
            <>
              <Button icon={<LoginOutlined />} onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button
                type="primary"
                icon={<UserAddOutlined />}
                onClick={() => navigate('/register')}
              >
                Register
              </Button>
            </>
          ) : (
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" trigger={['click']}>
              <Space style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 8 }}>
                <Avatar style={{ backgroundColor: '#1677ff' }}>
                  {user.name?.charAt(0)?.toUpperCase() || 'A'}
                </Avatar>
                <div style={{ lineHeight: 1.2 }}>
                  <Text strong style={{ display: 'block', fontSize: 13 }}>
                    {user.name}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 11, textTransform: 'capitalize' }}>
                    {user.role}
                  </Text>
                </div>
              </Space>
            </Dropdown>
          )}
        </Space>
      ) : (
        <Button
          type="text"
          icon={<MenuOutlined style={{ fontSize: 20 }} />}
          onClick={() => setDrawerOpen(true)}
        />
      )}

      <Drawer
        title="JobPortal Menu"
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width={280}
      >
        <Menu
          mode="vertical"
          selectedKeys={[location.pathname]}
          onClick={() => setDrawerOpen(false)}
          items={[
            ...navItems,
            ...(user
              ? [
                  {
                    key: '/profile',
                    icon: <UserOutlined />,
                    label: <Link to="/profile">Profile</Link>,
                  },
                  {
                    key: 'logout',
                    icon: <LogoutOutlined />,
                    label: 'Logout',
                    danger: true,
                    onClick: handleLogout,
                  },
                ]
              : [
                  {
                    key: '/login',
                    icon: <LoginOutlined />,
                    label: <Link to="/login">Login</Link>,
                  },
                  {
                    key: '/register',
                    icon: <UserAddOutlined />,
                    label: <Link to="/register">Register</Link>,
                  },
                ]),
          ]}
          style={{ borderInlineEnd: 'none' }}
        />
      </Drawer>
    </Header>
  );
}
