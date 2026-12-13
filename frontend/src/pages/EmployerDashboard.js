import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  App as AntdApp,
  Avatar,
  Button,
  Card,
  Col,
  Drawer,
  Empty,
  List,
  Popconfirm,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
} from 'antd';
import {
  CheckCircleOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlusOutlined,
  SolutionOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';

const { Title, Text, Paragraph } = Typography;

const statusColors = {
  pending: 'gold',
  reviewed: 'blue',
  shortlisted: 'cyan',
  rejected: 'red',
  hired: 'green',
};

export default function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [appsLoading, setAppsLoading] = useState(false);

  useEffect(() => {
    axios
      .get('/api/jobs/employer/myjobs')
      .then((r) => setJobs(Array.isArray(r.data) ? r.data : []))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, []);

  const viewApplications = async (job) => {
    setSelectedJob(job);
    setAppsLoading(true);
    try {
      const { data } = await axios.get(`/api/applications/job/${job._id}`);
      setApplications(Array.isArray(data) ? data : []);
    } catch {
      message.error('Failed to load applicants');
    } finally {
      setAppsLoading(false);
    }
  };

  const updateStatus = async (appId, status) => {
    try {
      await axios.put(`/api/applications/${appId}/status`, { status });
      message.success('Status updated!');
      if (selectedJob) {
        viewApplications(selectedJob);
      }
    } catch {
      message.error('Failed to update status');
    }
  };

  const deleteJob = async (jobId) => {
    try {
      await axios.delete(`/api/jobs/${jobId}`);
      setJobs(jobs.filter((j) => j._id !== jobId));
      message.success('Job deleted');
    } catch {
      message.error('Failed to delete job');
    }
  };

  const stats = [
    {
      label: 'Jobs Posted',
      value: jobs.length,
      icon: <SolutionOutlined style={{ color: '#1677ff' }} />,
    },
    {
      label: 'Active Jobs',
      value: jobs.filter((j) => j.isActive).length,
      icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
    },
    {
      label: 'Total Applicants',
      value: jobs.reduce((a, j) => a + (j.applicants?.length || 0), 0),
      icon: <TeamOutlined style={{ color: '#722ed1' }} />,
    },
  ];

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (title) => <Text strong>{title}</Text>,
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: 'Type',
      dataIndex: 'jobType',
      key: 'jobType',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: 'Applicants',
      key: 'applicants',
      render: (_, record) => (
        <Button size="small" icon={<EyeOutlined />} onClick={() => viewApplications(record)}>
          View ({record.applicants?.length || 0})
        </Button>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (active) => (
        <Tag color={active ? 'green' : 'red'}>{active ? 'Active' : 'Closed'}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Popconfirm
          title="Delete this job?"
          description="This action cannot be undone."
          onConfirm={() => deleteJob(record._id)}
          okText="Delete"
          cancelText="Cancel"
        >
          <Button danger size="small" icon={<DeleteOutlined />}>
            Delete
          </Button>
        </Popconfirm>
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
            Employer Dashboard
          </Title>
          <Text type="secondary">{user.companyName || user.name}</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/employer/post-job')}>
          Post New Job
        </Button>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {stats.map((s) => (
          <Col xs={24} sm={8} key={s.label}>
            <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <Statistic title={s.label} value={s.value} prefix={s.icon} />
            </Card>
          </Col>
        ))}
      </Row>

      <Card
        title="Your Job Listings"
        bordered={false}
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
      >
        <Table
          rowKey="_id"
          columns={columns}
          dataSource={jobs}
          loading={loading}
          scroll={{ x: 700 }}
          locale={{
            emptyText: (
              <Empty description="No jobs posted yet.">
                <Button type="primary" onClick={() => navigate('/employer/post-job')}>
                  Post Your First Job
                </Button>
              </Empty>
            ),
          }}
        />
      </Card>

      <Drawer
        title={selectedJob ? `Applicants — ${selectedJob.title}` : 'Applicants'}
        placement="right"
        width={540}
        open={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
      >
        <List
          loading={appsLoading}
          dataSource={applications}
          locale={{ emptyText: <Empty description="No applications yet." /> }}
          renderItem={(app) => (
            <List.Item style={{ display: 'block', padding: '16px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <Space align="start">
                  <Avatar style={{ backgroundColor: '#1677ff' }}>
                    {app.applicant?.name?.charAt(0)?.toUpperCase() || 'A'}
                  </Avatar>
                  <div>
                    <Text strong style={{ display: 'block' }}>
                      {app.applicant?.name}
                    </Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {app.applicant?.email}
                      {app.applicant?.phone ? ` • ${app.applicant.phone}` : ''}
                    </Text>
                    {app.applicant?.skills?.length > 0 && (
                      <div style={{ marginTop: 6 }}>
                        {app.applicant.skills.map((skill) => (
                          <Tag key={skill}>{skill}</Tag>
                        ))}
                      </div>
                    )}
                  </div>
                </Space>

                <Space direction="vertical" align="end" size={6}>
                  <Tag color={statusColors[app.status] || 'default'} style={{ textTransform: 'capitalize', marginInlineEnd: 0 }}>
                    {app.status}
                  </Tag>
                  <Select
                    size="small"
                    value={app.status}
                    style={{ width: 130 }}
                    onChange={(val) => updateStatus(app._id, val)}
                    options={['pending', 'reviewed', 'shortlisted', 'rejected', 'hired'].map((s) => ({
                      label: s.charAt(0).toUpperCase() + s.slice(1),
                      value: s,
                    }))}
                  />
                </Space>
              </div>

              {app.coverLetter && (
                <Card size="small" style={{ marginTop: 12, background: '#fafafa' }}>
                  <Text strong style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>
                    Cover Letter
                  </Text>
                  <Paragraph style={{ margin: 0, fontSize: 13 }}>{app.coverLetter}</Paragraph>
                </Card>
              )}
            </List.Item>
          )}
        />
      </Drawer>
    </div>
  );
}
