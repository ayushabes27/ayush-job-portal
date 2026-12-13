import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import {
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  Empty,
  Input,
  Row,
  Select,
  Space,
  Spin,
  Tag,
  Typography,
} from 'antd';
import {
  ClockCircleOutlined,
  DollarOutlined,
  EnvironmentOutlined,
  ReloadOutlined,
  SearchOutlined,
  SolutionOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

const JobCard = ({ job }) => (
  <Link to={`/jobs/${job._id}`} style={{ display: 'block', height: '100%' }}>
    <Card
      hoverable
      bordered={false}
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      }}
      styles={{ body: { display: 'flex', flexDirection: 'column', height: '100%', gap: 12 } }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <Space align="start" size={12}>
          <Avatar
            size={44}
            style={{ backgroundColor: '#1677ff', fontWeight: 600, flexShrink: 0 }}
          >
            {job.company?.charAt(0)?.toUpperCase() || 'C'}
          </Avatar>
          <div>
            <Title level={5} style={{ margin: 0, lineHeight: 1.3 }}>
              {job.title}
            </Title>
            <Text type="secondary">{job.company}</Text>
          </div>
        </Space>
        <Tag color="blue" style={{ marginInlineEnd: 0, flexShrink: 0 }}>
          {job.jobType}
        </Tag>
      </div>

      <Space direction="vertical" size={6} style={{ color: '#595959', fontSize: 13 }}>
        <Space size={6}>
          <EnvironmentOutlined />
          <Text type="secondary">{job.location}</Text>
        </Space>
        <Space size={6}>
          <SolutionOutlined />
          <Text type="secondary">{job.experience}</Text>
        </Space>
        {job.salary?.min ? (
          <Space size={6}>
            <DollarOutlined />
            <Text type="secondary">
              ₹{job.salary.min / 1000}k - ₹{job.salary.max / 1000}k
            </Text>
          </Space>
        ) : null}
      </Space>

      {job.skills?.length > 0 && (
        <Space wrap size={[4, 6]}>
          {job.skills.slice(0, 3).map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </Space>
      )}

      <div style={{ marginTop: 'auto' }}>
        <Divider style={{ margin: '8px 0 12px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Tag color="green">{job.category}</Tag>
          <Space size={4} style={{ fontSize: 12, color: '#8c8c8c' }}>
            <ClockCircleOutlined />
            <span>{new Date(job.createdAt).toLocaleDateString()}</span>
          </Space>
        </div>
      </div>
    </Card>
  </Link>
);

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: '',
    jobType: '',
    category: searchParams.get('category') || '',
    experience: '',
  });

  const fetchJobs = useCallback(async (activeFilters = filters) => {
    setLoading(true);
    try {
      const params = new URLSearchParams(
        Object.fromEntries(Object.entries(activeFilters).filter(([, v]) => v))
      );
      const { data } = await axios.get(`/api/jobs?${params}`);
      setJobs(Array.isArray(data) ? data : []);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchJobs(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleReset = () => {
    const empty = { search: '', location: '', jobType: '', category: '', experience: '' };
    setFilters(empty);
    fetchJobs(empty);
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <Title level={2} style={{ margin: 0 }}>
            Browse All Jobs
          </Title>
          <Text type="secondary">{jobs.length} opportunities found</Text>
        </div>
      </div>

      {/* Search & Filters */}
      <Card bordered={false} style={{ marginBottom: 28, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={8}>
            <Input
              prefix={<SearchOutlined />}
              placeholder="Search jobs, companies, skills..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              onPressEnter={() => fetchJobs(filters)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Input
              prefix={<EnvironmentOutlined />}
              placeholder="Location"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              onPressEnter={() => fetchJobs(filters)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder="All Job Types"
              value={filters.jobType || undefined}
              onChange={(val) => setFilters({ ...filters, jobType: val || '' })}
              allowClear
              options={['Full-time', 'Part-time', 'Remote', 'Contract', 'Internship'].map((t) => ({
                label: t,
                value: t,
              }))}
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder="All Categories"
              value={filters.category || undefined}
              onChange={(val) => setFilters({ ...filters, category: val || '' })}
              allowClear
              options={['Technology', 'Marketing', 'Finance', 'Design', 'Sales', 'HR', 'Other'].map((c) => ({
                label: c,
                value: c,
              }))}
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder="All Experience"
              value={filters.experience || undefined}
              onChange={(val) => setFilters({ ...filters, experience: val || '' })}
              allowClear
              options={['Fresher', '1-2 years', '2-5 years', '5+ years'].map((e) => ({
                label: e,
                value: e,
              }))}
            />
          </Col>
        </Row>
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Button icon={<ReloadOutlined />} onClick={handleReset}>
            Reset
          </Button>
          <Button type="primary" icon={<SearchOutlined />} onClick={() => fetchJobs(filters)}>
            Search
          </Button>
        </div>
      </Card>

      {/* Job Listings */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <Spin size="large" tip="Loading jobs..." />
        </div>
      ) : jobs.length === 0 ? (
        <Card bordered={false}>
          <Empty description="No jobs found. Try adjusting your filters." />
        </Card>
      ) : (
        <Row gutter={[20, 20]}>
          {jobs.map((job) => (
            <Col xs={24} md={12} lg={8} key={job._id}>
              <JobCard job={job} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
