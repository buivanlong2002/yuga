import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  Alert, 
  Typography,
  Row,
  Col,
  Divider,
  Space
} from 'antd';
import { 
  UserOutlined, 
  LockOutlined, 
  LoginOutlined,
  GoogleOutlined,
  FacebookOutlined
} from '@ant-design/icons';
import authService from '../services/authService';

const { Title, Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(values);
      
      if (response.token) {
        authService.setUserSession(response.token, response.username);
        navigate('/');
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (error) {
      setError(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row justify="center" align="middle" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <Col xs={24} sm={20} md={16} lg={12} xl={8}>
        <Card 
          style={{ 
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            borderRadius: '8px'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Title level={2} style={{ marginBottom: 8 }}>
              Welcome Back
            </Title>
            <Text type="secondary">
              Sign in to your YugaStore account
            </Text>
          </div>
          
          {error && (
            <Alert
              message="Login Error"
              description={error}
              type="error"
              showIcon
              style={{ marginBottom: 24 }}
            />
          )}
          
          <Form
            name="login"
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: 'Please input your username!' },
                { min: 3, message: 'Username must be at least 3 characters!' }
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Username"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: 'Please input your password!' },
                { min: 6, message: 'Password must be at least 6 characters!' }
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Password"
              />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                icon={<LoginOutlined />}
                block
                size="large"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </Form.Item>
          </Form>

          <Divider>or</Divider>

          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Space size="large">
              <Button 
                icon={<GoogleOutlined />} 
                size="large"
                style={{ color: '#db4437', borderColor: '#db4437' }}
              >
                Google
              </Button>
              <Button 
                icon={<FacebookOutlined />} 
                size="large"
                style={{ color: '#4267B2', borderColor: '#4267B2' }}
              >
                Facebook
              </Button>
            </Space>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Text type="secondary">
              Don't have an account?{' '}
              <Link to="/register" style={{ color: '#1890ff' }}>
                Sign up here
              </Link>
            </Text>
          </div>
        </Card>
      </Col>
    </Row>
  );
};

export default Login; 