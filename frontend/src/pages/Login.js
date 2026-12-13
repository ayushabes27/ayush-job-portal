import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Alert,
  App as AntdApp,
  Button,
  Card,
  Col,
  Form,
  Input,
  Row,
  Typography,
} from 'antd';
import { LockOutlined, LoginOutlined, MailOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;

export default function Login() {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const user = await login(values.email, values.password);
      message.success(`Welcome back, ${user.name}!`);
      navigate(user.role === 'employer' ? '/employer/dashboard' : '/dashboard');
    } catch (err) {
      message.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row justify="center" align="middle" style={{ minHeight: 'calc(100vh - 140px)', padding: '32px 16px' }}>
      <Col xs={24} sm={18} md={12} lg={9} xl={7}>
        <Card bordered={false} style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Title level={2} style={{ marginBottom: 4 }}>
              Welcome Back
            </Title>
            <Text type="secondary">Sign in to your JobPortal account</Text>
          </div>

          <Form layout="vertical" onFinish={handleSubmit} size="large">
            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="ayush@example.com" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="••••••••" />
            </Form.Item>

            <Form.Item style={{ marginBottom: 16 }}>
              <Button type="primary" htmlType="submit" loading={loading} block icon={<LoginOutlined />}>
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <Text type="secondary">
              Don't have an account? <Link to="/register">Register here</Link>
            </Text>
          </div>

          <Alert
            type="info"
            showIcon
            message="Sample Demo Accounts"
            description={
              <div style={{ fontSize: 13 }}>
                <div><strong>Job Seeker:</strong> ayush.seeker@demo.com / demo123</div>
                <div><strong>Employer:</strong> ayush.employer@demo.com / demo123</div>
              </div>
            }
          />
        </Card>
      </Col>
    </Row>
  );
}
