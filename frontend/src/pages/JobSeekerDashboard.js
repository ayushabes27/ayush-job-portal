import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import {
  Button,
  Card,
  Col,
  Empty,
  Row,
  Statistic,
  Table,
  Tag,
  Typography,
} from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  SearchOutlined,
  StarOutlined,
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;

const statusColors = {
  pending: 'gold',
  reviewed: 'blue',
  shortlisted: 'green',
  rejected: 'red',
  hired: 'purple',
};

export default function JobSeekerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('/api/applications/my/applications')
      .then((r) => setApplications(Array.isArray(r.data) ? r.data : []))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    {
      label: 'Total Applied',
      value: applications.length,
      icon: <FileTextOutlined style={{ color: '#1677ff' }} />,
    },
    {
      label: 'Shortlisted',
      value: applications.filter((a) => a.status === 'shortlisted').length,
      icon: <StarOutlined style={{ color: '#52c41a' }} />,
    },
    {
      label: 'Hired',
      value: applications.filter((a) => a.status === 'hired').length,
      icon: <CheckCircleOutlined style={{ color: '#722ed1' }} />,
    },
    {
      label: 'Pending',
      value: applications.filter((a) => a.status === 'pending').length,
      icon: <ClockCircleOutlined style={{ color: '#fa8c16' }} />,
    },
  ];

  const columns = [
    {
      title: 'Job Title',
      dataIndex: ['job', 'title'],
      key: 'title',
      render: (text, record) => (
        <Link to={`/jobs/${record.job?._id}`} style={{ fontWeight: 500 }}>
          {text || 'Untitled Job'}
        </Link>
      ),
    },
    {
      title: 'Company',
      dataIndex: ['job', 'company'],
      key: 'company',
    },
    {
      title: 'Location',
      dataIndex: ['job', 'location'],
      key: 'location',
    },
    {
      title: 'Type',
      dataIndex: ['job', 'jobType'],
      key: 'jobType',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: 'Applied On',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusColors[status] || 'default'} style={{ textTransform: 'capitalize' }}>
          {status}
        </Tag>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <Title level={2} style={{ margin: 0 }}>
            Hello, {user.name}
          </Title>
          <Text type="secondary">Track all your job applications here</Text>
        </div>
        <Button type="primary" icon={<SearchOutlined />} onClick={() => navigate('/jobs')}>
          Browse More Jobs
        </Button>
      </div>

      {/* Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {stats.map((s) => (
          <Col xs={12} md={6} key={s.label}>
            <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <Statistic title={s.label} value={s.value} prefix={s.icon} />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Applications Table */}
      <Card
        title={`My Applications (${applications.length})`}
        bordered={false}
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
      >
        <Table
          rowKey="_id"
          columns={columns}
          dataSource={applications}
          loading={loading}
          scroll={{ x: 700 }}
          locale={{
            emptyText: (
              <Empty description="No applications yet.">
                <Button type="primary" onClick={() => navigate('/jobs')}>
                  Start Applying
                </Button>
              </Empty>
            ),
          }}
        />
      </Card>
    </div>
  );
}
