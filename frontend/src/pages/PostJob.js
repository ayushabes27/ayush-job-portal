import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  App as AntdApp,
  Button,
  Card,
  Col,
  DatePicker,
  Divider,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Typography,
} from 'antd';
import { RocketOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export default function PostJob() {
  const navigate = useNavigate();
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
        salary: {
          min: Number(values.salaryMin) || 0,
          max: Number(values.salaryMax) || 0,
        },
        deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : undefined,
      };
      await axios.post('/api/jobs', payload);
      message.success('Job posted successfully!');
      navigate('/employer/dashboard');
    } catch (err) {
      message.error(err.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 880, margin: '0 auto', padding: '32px 24px' }}>
      <Card bordered={false} style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ marginBottom: 24 }}>
          <Title level={2} style={{ marginBottom: 4 }}>
            Post a New Job
          </Title>
          <Text type="secondary">Fill in the details to find the perfect candidate</Text>
        </div>

        <Form
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            jobType: 'Full-time',
            experience: 'Fresher',
            category: 'Technology',
          }}
        >
          <Divider orientation="left">Basic Information</Divider>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                name="title"
                label="Job Title"
                rules={[{ required: true, message: 'Please enter a job title' }]}
              >
                <Input placeholder="e.g. Senior React Developer" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                name="company"
                label="Company Name"
                rules={[{ required: true, message: 'Please enter your company name' }]}
              >
                <Input placeholder="e.g. Ayush Tech Pvt Ltd" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                name="location"
                label="Location"
                rules={[{ required: true, message: 'Please enter a location' }]}
              >
                <Input placeholder="e.g. Bangalore, Remote" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item name="jobType" label="Job Type">
                <Select
                  options={['Full-time', 'Part-time', 'Remote', 'Contract', 'Internship'].map((t) => ({
                    label: t,
                    value: t,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item name="experience" label="Experience Required">
                <Select
                  options={['Fresher', '1-2 years', '2-5 years', '5+ years'].map((e) => ({
                    label: e,
                    value: e,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item name="category" label="Category">
                <Select
                  options={['Technology', 'Marketing', 'Finance', 'Design', 'Sales', 'HR', 'Other'].map((c) => ({
                    label: c,
                    value: c,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left">Compensation & Skills</Divider>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item name="salaryMin" label="Min Salary (₹ per year)">
                <InputNumber style={{ width: '100%' }} min={0} placeholder="e.g. 300000" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item name="salaryMax" label="Max Salary (₹ per year)">
                <InputNumber style={{ width: '100%' }} min={0} placeholder="e.g. 600000" />
              </Form.Item>
            </Col>
            <Col xs={24} md={14}>
              <Form.Item name="skills" label="Required Skills (comma separated)">
                <Input placeholder="e.g. React, Node.js, MongoDB, JavaScript" />
              </Form.Item>
            </Col>
            <Col xs={24} md={10}>
              <Form.Item name="deadline" label="Application Deadline">
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left">Job Description</Divider>
          <Form.Item
            name="description"
            label="Describe the role, responsibilities, and requirements"
            rules={[{ required: true, message: 'Please enter a job description' }]}
          >
            <Input.TextArea rows={6} placeholder="Write a detailed job description..." />
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <Button onClick={() => navigate('/employer/dashboard')}>Cancel</Button>
            <Button type="primary" size="large" htmlType="submit" loading={loading} icon={<RocketOutlined />}>
              Post Job
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
