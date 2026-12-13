import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  App as AntdApp,
  Avatar,
  Button,
  Card,
  Col,
  Descriptions,
  Divider,
  Form,
  Input,
  Result,
  Row,
  Space,
  Spin,
  Tag,
  Typography,
} from 'antd';
import {
  ArrowLeftOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  SendOutlined,
  SolutionOutlined,
  TagOutlined,
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';

const { Title, Paragraph, Text } = Typography;

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    axios
      .get(`/api/jobs/${id}`)
      .then((r) => setJob(r.data))
      .catch(() => message.error('Job not found'))
      .finally(() => setLoading(false));
  }, [id, message]);

  const handleApply = async (values) => {
    if (!user) {
      message.info('Please login to apply');
      return navigate('/login');
    }
    setApplying(true);
    try {
      await axios.post(`/api/applications/${id}`, { coverLetter: values.coverLetter });
      message.success('Application submitted successfully!');
      setShowForm(false);
    } catch (err) {
      message.error(err.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <Spin size="large" tip="Loading job details..." />
      </div>
    );
  }

  if (!job) {
    return (
      <Result
        status="404"
        title="Job Not Found"
        subTitle="The job listing you are looking for does not exist or was removed."
        extra={
          <Button type="primary" onClick={() => navigate('/jobs')}>
            Back to Jobs
          </Button>
        }
      />
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/jobs')}
        style={{ paddingLeft: 0, marginBottom: 16 }}
      >
        Back to Jobs
      </Button>

      <Row gutter={[24, 24]}>
        {/* Main Content */}
        <Col xs={24} lg={16}>
          <Space direction="vertical" size={20} style={{ width: '100%' }}>
            <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                <Space align="start" size={16}>
                  <Avatar size={64} style={{ backgroundColor: '#1677ff', fontSize: 26, fontWeight: 700 }}>
                    {job.company?.charAt(0)?.toUpperCase() || 'C'}
                  </Avatar>
                  <div>
                    <Title level={2} style={{ margin: 0 }}>
                      {job.title}
                    </Title>
                    <Text type="secondary" style={{ fontSize: 15 }}>
                      {job.company} • {job.location}
                    </Text>
                  </div>
                </Space>

                {user?.role === 'jobseeker' && (
                  <Button
                    type={showForm ? 'default' : 'primary'}
                    size="large"
                    icon={<SendOutlined />}
                    onClick={() => setShowForm(!showForm)}
                  >
                    {showForm ? 'Cancel' : 'Apply Now'}
                  </Button>
                )}
                {!user && (
                  <Button type="primary" size="large" onClick={() => navigate('/login')}>
                    Login to Apply
                  </Button>
                )}
              </div>

              <Divider style={{ margin: '18px 0' }} />

              <Space wrap size={[8, 8]}>
                <Tag color="blue">{job.jobType}</Tag>
                <Tag color="green">{job.experience}</Tag>
                <Tag color="purple">{job.category}</Tag>
                {job.salary?.min ? (
                  <Tag color="gold" icon={<DollarOutlined />}>
                    ₹{job.salary.min / 1000}k - ₹{job.salary.max / 1000}k
                  </Tag>
                ) : null}
              </Space>
            </Card>

            {showForm && (
              <Card
                title="Submit Your Application"
                bordered={false}
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
              >
                <Form layout="vertical" onFinish={handleApply}>
                  <Form.Item
                    name="coverLetter"
                    label="Cover Letter"
                    rules={[{ required: true, message: 'Please write a short cover letter' }]}
                  >
                    <Input.TextArea
                      rows={5}
                      placeholder="Tell the employer why you're a great fit for this role..."
                    />
                  </Form.Item>
                  <Button type="primary" htmlType="submit" loading={applying} icon={<SendOutlined />}>
                    Submit Application
                  </Button>
                </Form>
              </Card>
            )}

            <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <Title level={4}>Job Description</Title>
              <Paragraph style={{ whiteSpace: 'pre-line', fontSize: 15, color: '#374151', lineHeight: 1.7 }}>
                {job.description}
              </Paragraph>

              {job.skills?.length > 0 && (
                <>
                  <Divider />
                  <Title level={5}>Required Skills</Title>
                  <Space wrap size={[8, 8]}>
                    {job.skills.map((s) => (
                      <Tag key={s} color="geekblue">
                        {s}
                      </Tag>
                    ))}
                  </Space>
                </>
              )}
            </Card>
          </Space>
        </Col>

        {/* Sidebar */}
        <Col xs={24} lg={8}>
          <Space direction="vertical" size={20} style={{ width: '100%' }}>
            <Card title="Job Overview" bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <Descriptions column={1} size="small">
                <Descriptions.Item label={<Space><CalendarOutlined /> Posted</Space>}>
                  {new Date(job.createdAt).toLocaleDateString()}
                </Descriptions.Item>
                <Descriptions.Item label={<Space><SolutionOutlined /> Type</Space>}>
                  {job.jobType}
                </Descriptions.Item>
                <Descriptions.Item label={<Space><EnvironmentOutlined /> Location</Space>}>
                  {job.location}
                </Descriptions.Item>
                <Descriptions.Item label={<Space><SolutionOutlined /> Experience</Space>}>
                  {job.experience}
                </Descriptions.Item>
                <Descriptions.Item label={<Space><TagOutlined /> Category</Space>}>
                  {job.category}
                </Descriptions.Item>
                {job.deadline && (
                  <Descriptions.Item label={<Space><ClockCircleOutlined /> Deadline</Space>}>
                    {new Date(job.deadline).toLocaleDateString()}
                  </Descriptions.Item>
                )}
              </Descriptions>
            </Card>

            {job.employer && (
              <Card title="About the Company" bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <Paragraph type="secondary">
                  {job.employer.companyDescription || 'No company description provided.'}
                </Paragraph>
                {job.employer.companyWebsite && (
                  <Button
                    type="default"
                    icon={<GlobalOutlined />}
                    href={job.employer.companyWebsite}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit Website
                  </Button>
                )}
              </Card>
            )}
          </Space>
        </Col>
      </Row>
    </div>
  );
}
