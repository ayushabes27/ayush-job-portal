import React, { useState } from 'react';
import axios from 'axios';
import {
  App as AntdApp,
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  Row,
  Select,
  Space,
  Tag,
  Typography,
} from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { message } = AntdApp.useApp();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        skills: (values.skills || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const { data } = await axios.put('/api/users/profile', payload);
      updateUser(data);
      message.success('Profile updated!');
    } catch {
      message.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 24px' }}>
      <Card bordered={false} style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
        <Space size={16} align="center" style={{ marginBottom: 16 }}>
          <Avatar size={64} style={{ backgroundColor: '#1677ff', fontSize: 26, fontWeight: 700 }}>
            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
          </Avatar>
          <div>
            <Title level={3} style={{ margin: 0 }}>
              {user?.name || 'Ayush'}
            </Title>
            <Text type="secondary" style={{ display: 'block', marginBottom: 4 }}>
              {user?.email}
            </Text>
            <Tag color="blue" style={{ textTransform: 'capitalize' }}>
              {user?.role}
            </Tag>
          </div>
        </Space>

        <Form
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            name: user?.name || '',
            phone: user?.phone || '',
            location: user?.location || '',
            bio: user?.bio || '',
            skills: user?.skills?.join(', ') || '',
            experience: user?.experience || '',
            education: user?.education || '',
            companyName: user?.companyName || '',
            companyDescription: user?.companyDescription || '',
            companyWebsite: user?.companyWebsite || '',
          }}
        >
          <Divider orientation="left">Personal Information</Divider>
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item name="name" label="Full Name">
                <Input placeholder="Ayush" />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="phone" label="Phone">
                <Input placeholder="+91 XXXXX XXXXX" />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="location" label="Location">
                <Input placeholder="City, State" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="bio" label="Bio">
            <Input.TextArea rows={3} placeholder="Tell us about yourself..." />
          </Form.Item>

          {user?.role === 'jobseeker' && (
            <>
              <Divider orientation="left">Professional Details</Divider>
              <Form.Item name="skills" label="Skills (comma separated)">
                <Input placeholder="React, Node.js, MongoDB..." />
              </Form.Item>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item name="experience" label="Experience">
                    <Select
                      allowClear
                      placeholder="Select experience"
                      options={['Fresher', '1-2 years', '2-5 years', '5+ years'].map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item name="education" label="Education">
                    <Input placeholder="B.Tech CSE, University" />
                  </Form.Item>
                </Col>
              </Row>
            </>
          )}

          {user?.role === 'employer' && (
            <>
              <Divider orientation="left">Company Details</Divider>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item name="companyName" label="Company Name">
                    <Input placeholder="Ayush Tech Pvt Ltd" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item name="companyWebsite" label="Company Website">
                    <Input placeholder="https://..." />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item name="companyDescription" label="Company Description">
                <Input.TextArea rows={3} placeholder="Describe your company..." />
              </Form.Item>
            </>
          )}

          <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
            Save Changes
          </Button>
        </Form>
      </Card>
    </div>
  );
}
