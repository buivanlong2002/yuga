import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, Avatar, Dropdown, Space } from 'antd';
import { 
  ShoppingCartOutlined, 
  UserOutlined, 
  LogoutOutlined,
  HomeOutlined,
  BookOutlined
} from '@ant-design/icons';
import authService from '../services/authService';

const { Header } = Layout;

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = authService.isAuthenticated();
  const currentUser = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: `Welcome, ${currentUser?.username || 'Reader'}`,
      disabled: true,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">Home</Link>,
    },
    {
      key: '/products',
      icon: <BookOutlined />,
      label: <Link to="/products">Books</Link>,
    },
    {
      key: '/cart',
      icon: <ShoppingCartOutlined />,
      label: <Link to="/cart">Cart</Link>,
    },
  ];

  return (
    <Header 
      style={{ 
        position: 'fixed', 
        zIndex: 1, 
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 50px',
        background: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/" style={{ marginRight: 32 }}>
          <h1 style={{ 
            color: '#1890ff', 
            margin: 0, 
            fontSize: '24px',
            fontWeight: 'bold'
          }}>
            YugaBookstore
          </h1>
        </Link>
        
        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ 
            border: 'none',
            background: 'transparent',
            flex: 1
          }}
        />
      </div>

      <Space>
        {isLoggedIn ? (
          <Dropdown
            menu={{ items: userMenuItems }}
            placement="bottomRight"
            arrow
          >
            <Button 
              type="text" 
              icon={<Avatar icon={<UserOutlined />} size="small" />}
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              {currentUser?.username}
            </Button>
          </Dropdown>
        ) : (
          <Space>
            <Button type="text">
              <Link to="/login">Login</Link>
            </Button>
            <Button type="primary">
              <Link to="/register" style={{ color: 'white' }}>Register</Link>
            </Button>
          </Space>
        )}
      </Space>
    </Header>
  );
};

export default Navbar; 