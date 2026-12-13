import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import {
  App as AntdApp,
  Avatar,
  Button,
  Card,
  Divider,
  Form,
  Input,
  Modal,
  Segmented,
  Space,
  Tag,
  Typography,
} from 'antd';
import { BankOutlined, GoogleOutlined, UserOutlined } from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';

const { Text } = Typography;
const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;

function RealGoogleButton({ role, label }) {
  const { googleLogin } = useAuth();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const [loading, setLoading] = useState(false);

  const triggerGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const { data: profile } = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const user = await googleLogin({
          name: profile.name,
          email: profile.email,
          googleId: profile.sub,
          avatar: profile.picture,
          role: role || 'jobseeker',
        });
        message.success(`Signed in with Google as ${user.name}!`);
        navigate(user.role === 'employer' ? '/employer/dashboard' : '/dashboard');
      } catch (err) {
        message.error(err.response?.data?.message || 'Google authentication failed');
      } finally {
        setLoading(false);
      }
    },
    onError: () => {
      message.error('Google Sign-In was cancelled or failed');
    },
  });

  return (
    <Button
      size="large"
      block
      icon={<GoogleOutlined style={{ color: '#DB4437' }} />}
      loading={loading}
      onClick={() => triggerGoogleLogin()}
    >
      {label || 'Continue with Google'}
    </Button>
  );
}

function DemoGoogleButton({ role, label }) {
  const { googleLogin } = useAuth();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const [open, setOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(role || 'jobseeker');
  const [loading, setLoading] = useState(false);

  const handleOpen = () => {
    setSelectedRole(role || 'jobseeker');
    setOpen(true);
  };

  const completeGoogleAuth = async (account) => {
    setLoading(true);
    try {
      const user = await googleLogin({
        name: account.name,
        email: account.email,
        googleId: account.googleId || `google_${Date.now()}`,
        role: account.role || selectedRole,
        companyName: account.companyName,
      });
      setOpen(false);
      message.success(`Signed in with Google as ${user.name} (${user.role})!`);
      navigate(user.role === 'employer' ? '/employer/dashboard' : '/dashboard');
    } catch (err) {
      message.error(err.response?.data?.message || 'Google authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const presetAccounts = [
    {
      name: 'Ayush',
      email: 'ayush.seeker@gmail.com',
      role: 'jobseeker',
      tag: 'Job Seeker',
      googleId: 'google_ayush_seeker',
    },
    {
      name: 'Ayush',
      email: 'ayush.employer@gmail.com',
      role: 'employer',
      companyName: 'Ayush Tech Solutions',
      tag: 'Employer',
      googleId: 'google_ayush_employer',
    },
  ];

  return (
    <>
      <Button
        size="large"
        block
        icon={<GoogleOutlined style={{ color: '#DB4437' }} />}
        onClick={handleOpen}
      >
        {label || 'Continue with Google'}
      </Button>

      <Modal
        title={
          <Space>
            <GoogleOutlined style={{ color: '#DB4437', fontSize: 18 }} />
            <span>Sign in with Google</span>
          </Space>
        }
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div>
            <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
              Select account role:
            </Text>
            <Segmented
              block
              value={selectedRole}
              onChange={setSelectedRole}
              options={[
                { label: 'Job Seeker', value: 'jobseeker', icon: <UserOutlined /> },
                { label: 'Employer', value: 'employer', icon: <BankOutlined /> },
              ]}
            />
          </div>

          <div>
            <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
              Choose a Google account:
            </Text>
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              {presetAccounts.map((acc) => (
                <Card
                  key={acc.email}
                  hoverable
                  size="small"
                  onClick={() => completeGoogleAuth({ ...acc, role: acc.role })}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Space>
                      <Avatar style={{ backgroundColor: '#1677ff' }}>
                        {acc.name.charAt(0)}
                      </Avatar>
                      <div>
                        <Text strong style={{ display: 'block' }}>
                          {acc.companyName ? `${acc.name} (${acc.companyName})` : acc.name}
                        </Text>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {acc.email}
                        </Text>
                      </div>
                    </Space>
                    <Tag color={acc.role === 'employer' ? 'purple' : 'blue'}>{acc.tag}</Tag>
                  </div>
                </Card>
              ))}
            </Space>
          </div>

          <Divider plain style={{ margin: '4px 0' }}>
            Or use another Google email
          </Divider>

          <Form
            layout="vertical"
            onFinish={(vals) =>
              completeGoogleAuth({
                name: vals.name,
                email: vals.email,
                role: selectedRole,
                companyName: selectedRole === 'employer' ? vals.companyName : undefined,
              })
            }
          >
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: 'Enter your name' }]}
            >
              <Input placeholder="Ayush" />
            </Form.Item>
            <Form.Item
              name="email"
              label="Google Email"
              rules={[
                { required: true, message: 'Enter your Gmail address' },
                { type: 'email', message: 'Enter a valid email' },
              ]}
            >
              <Input placeholder="ayush@gmail.com" />
            </Form.Item>
            {selectedRole === 'employer' && (
              <Form.Item name="companyName" label="Company Name">
                <Input placeholder="Ayush Tech Solutions" />
              </Form.Item>
            )}
            <Button type="primary" htmlType="submit" block loading={loading}>
              Continue as {selectedRole === 'employer' ? 'Employer' : 'Job Seeker'}
            </Button>
          </Form>
        </Space>
      </Modal>
    </>
  );
}

export default function GoogleAuthButton({ role, label }) {
  if (GOOGLE_CLIENT_ID) {
    return <RealGoogleButton role={role} label={label} />;
  }
  return <DemoGoogleButton role={role} label={label} />;
}
