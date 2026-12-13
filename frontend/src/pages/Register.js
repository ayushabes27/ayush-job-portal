import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  App as AntdApp,
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  Row,
  Segmented,
  Typography,
} from 'antd';
import {
  BankOutlined,
  LockOutlined,
  MailOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import GoogleAuthButton from '../components/common/GoogleAuthButton';

const { Title, Text } = Typography;

export default function Register() {
  const [role, setRole] = useState('jobseeker');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const user = await register({ ...values, role });
      message.success(`Account created! Welcome, ${user.name}!`);
      navigate(user.role === 'employer' ? '/employer/dashboard' : '/dashboard');
    } catch (err) {
      message.error(err.response?.data?.message || 'Registration failed');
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
              Create Account
            </Title>
            <Text type="secondary">Join thousands of job seekers and employers</Text>
          </div>

          <Form layout="vertical" onFinish={handleSubmit} size="large">
            <Form.Item label="I am a...">
              <Segmented
                block
                value={role}
                onChange={setRole}
                options={[
                  { label: 'Job Seeker', value: 'jobseeker', icon: <UserOutlined /> },
                  { label: 'Employer', value: 'employer', icon: <BankOutlined /> },
                ]}
              />
            </Form.Item>

            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: 'Please enter your full name' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Ayush" />
            </Form.Item>

            {role === 'employer' && (
              <Form.Item
                name="companyName"
                label="Company Name"
                rules={[{ required: true, message: 'Please enter your company name' }]}
              >
                <Input prefix={<BankOutlined />} placeholder="Ayush Tech Pvt Ltd" />
              </Form.Item>
            )}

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
              rules={[
                { required: true, message: 'Please enter a password' },
                { min: 6, message: 'Password must be at least 6 characters' },
              ]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Min 6 characters" />
            </Form.Item>

            <Form.Item style={{ marginBottom: 12 }}>
              <Button type="primary" htmlType="submit" loading={loading} block icon={<UserAddOutlined />}>
                Create Account
              </Button>
            </Form.Item>
          </Form>

          <Divider plain style={{ margin: '12px 0' }}>
            or
          </Divider>

          <div style={{ marginBottom: 16 }}>
            <GoogleAuthButton
              role={role}
              label={`Sign up with Google as ${role === 'employer' ? 'Employer' : 'Job Seeker'}`}
            />
          </div>

          <div style={{ textAlign: 'center' }}>
            <Text type="secondary">
              Already have an account? <Link to="/login">Sign in</Link>
            </Text>
          </div>
        </Card>
      </Col>
    </Row>
  );
}
