import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Button,
  Card,
  Col,
  Input,
  Row,
  Space,
  Statistic,
  Tag,
  Typography,
} from 'antd';
import {
  BankOutlined,
  BarChartOutlined,
  BgColorsOutlined,
  CheckCircleOutlined,
  LaptopOutlined,
  RocketOutlined,
  SearchOutlined,
  SolutionOutlined,
  SoundOutlined,
  TeamOutlined,
  UsergroupAddOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

export default function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (value) => {
    const query = (value ?? search).trim();
    navigate(`/jobs?search=${encodeURIComponent(query)}`);
  };

  const categories = [
    { icon: <LaptopOutlined style={{ fontSize: 28, color: '#1677ff' }} />, name: 'Technology', count: '2.3k jobs' },
    { icon: <BarChartOutlined style={{ fontSize: 28, color: '#52c41a' }} />, name: 'Finance', count: '1.1k jobs' },
    { icon: <BgColorsOutlined style={{ fontSize: 28, color: '#eb2f96' }} />, name: 'Design', count: '890 jobs' },
    { icon: <SoundOutlined style={{ fontSize: 28, color: '#fa8c16' }} />, name: 'Marketing', count: '1.5k jobs' },
    { icon: <TeamOutlined style={{ fontSize: 28, color: '#722ed1' }} />, name: 'Sales', count: '980 jobs' },
    { icon: <UsergroupAddOutlined style={{ fontSize: 28, color: '#13c2c2' }} />, name: 'HR', count: '560 jobs' },
  ];

  const stats = [
    { value: '10,000+', label: 'Jobs Posted', icon: <SolutionOutlined style={{ color: '#1677ff' }} /> },
    { value: '5,000+', label: 'Companies', icon: <BankOutlined style={{ color: '#52c41a' }} /> },
    { value: '50,000+', label: 'Job Seekers', icon: <TeamOutlined style={{ color: '#722ed1' }} /> },
    { value: '8,000+', label: 'Hired', icon: <CheckCircleOutlined style={{ color: '#fa8c16' }} /> },
  ];

  const popularTags = ['React Developer', 'Node.js', 'Full Stack', 'Data Analyst'];

  return (
    <div>
      {/* Hero Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0958d9 0%, #1677ff 55%, #4096ff 100%)',
          padding: '72px 24px',
          textAlign: 'center',
          color: '#ffffff',
        }}
      >
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <Tag
            icon={<RocketOutlined />}
            color="rgba(255,255,255,0.18)"
            style={{
              color: '#ffffff',
              borderColor: 'rgba(255,255,255,0.35)',
              padding: '4px 14px',
              fontSize: 13,
              marginBottom: 20,
              borderRadius: 999,
            }}
          >
            #1 Job Portal in India
          </Tag>

          <Title
            level={1}
            style={{
              color: '#ffffff',
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              marginBottom: 16,
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            Find Your Dream Job Today
          </Title>

          <Paragraph
            style={{
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: 17,
              maxWidth: 600,
              margin: '0 auto 32px',
            }}
          >
            Connect with top companies and unlock your career potential. Thousands of curated opportunities waiting for you.
          </Paragraph>

          <div style={{ maxWidth: 640, margin: '0 auto 20px' }}>
            <Input.Search
              size="large"
              placeholder="Search job title, skills, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onSearch={handleSearch}
              enterButton={
                <Button type="primary" size="large" icon={<SearchOutlined />}>
                  Search Jobs
                </Button>
              }
              style={{
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                borderRadius: 8,
              }}
            />
          </div>

          <Space wrap size="small" style={{ justifyContent: 'center' }}>
            <Text style={{ color: 'rgba(255,255,255,0.85)' }}>Popular:</Text>
            {popularTags.map((tag) => (
              <Link key={tag} to={`/jobs?search=${encodeURIComponent(tag)}`}>
                <Tag
                  style={{
                    cursor: 'pointer',
                    background: 'rgba(255,255,255,0.15)',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: 999,
                    padding: '2px 12px',
                  }}
                >
                  {tag}
                </Tag>
              </Link>
            ))}
          </Space>
        </div>
      </div>

      {/* Main Content Container */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
        {/* Stats Section */}
        <Row gutter={[20, 20]} style={{ marginBottom: 56 }}>
          {stats.map((s) => (
            <Col xs={12} md={6} key={s.label}>
              <Card bordered={false} style={{ textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <Statistic
                  title={s.label}
                  value={s.value}
                  prefix={s.icon}
                  valueStyle={{ fontWeight: 700, color: '#111827' }}
                />
              </Card>
            </Col>
          ))}
        </Row>

        {/* Categories Section */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Title level={2} style={{ marginBottom: 8 }}>
            Browse by Category
          </Title>
          <Paragraph type="secondary" style={{ fontSize: 16 }}>
            Explore jobs across all major industries
          </Paragraph>
        </div>

        <Row gutter={[20, 20]} style={{ marginBottom: 56 }}>
          {categories.map((cat) => (
            <Col xs={12} sm={8} md={4} key={cat.name}>
              <Link to={`/jobs?category=${encodeURIComponent(cat.name)}`}>
                <Card
                  hoverable
                  bordered={false}
                  style={{
                    textAlign: 'center',
                    height: '100%',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <div style={{ marginBottom: 12 }}>{cat.icon}</div>
                  <Title level={5} style={{ marginBottom: 4 }}>
                    {cat.name}
                  </Title>
                  <Text type="secondary">{cat.count}</Text>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>

        {/* CTA Section */}
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <Card
              bordered={false}
              style={{
                background: 'linear-gradient(135deg, #e6f4ff 0%, #f0f5ff 100%)',
                height: '100%',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
              styles={{ body: { padding: 32 } }}
            >
              <Title level={3} style={{ marginBottom: 8 }}>
                Looking for a job?
              </Title>
              <Paragraph type="secondary" style={{ fontSize: 15, marginBottom: 24 }}>
                Create your profile and apply to thousands of jobs in minutes.
              </Paragraph>
              <Button type="primary" size="large" onClick={() => navigate('/register')}>
                Get Started Free
              </Button>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card
              bordered={false}
              style={{
                background: 'linear-gradient(135deg, #f6ffed 0%, #fcffe6 100%)',
                height: '100%',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
              styles={{ body: { padding: 32 } }}
            >
              <Title level={3} style={{ marginBottom: 8 }}>
                Hiring talent?
              </Title>
              <Paragraph type="secondary" style={{ fontSize: 15, marginBottom: 24 }}>
                Post your job and reach thousands of qualified candidates.
              </Paragraph>
              <Button type="primary" size="large" onClick={() => navigate('/register')}>
                Post a Job
              </Button>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
