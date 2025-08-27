import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Typography, 
  Space,
  Statistic,
  Carousel
} from 'antd';
import { 
  BookOutlined, 
  ShoppingCartOutlined, 
  UserOutlined,
  StarOutlined,
  ReadOutlined,
  HeartOutlined
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const Home = () => {
  const features = [
    {
      icon: <BookOutlined style={{ fontSize: '48px', color: '#1890ff' }} />,
      title: 'Vast Book Collection',
      description: 'Discover thousands of books across all genres and categories'
    },
    {
      icon: <ReadOutlined style={{ fontSize: '48px', color: '#52c41a' }} />,
      title: 'Reading Experience',
      description: 'Find your next favorite book with our curated recommendations'
    },
    {
      icon: <HeartOutlined style={{ fontSize: '48px', color: '#722ed1' }} />,
      title: 'Book Lovers Paradise',
      description: 'Everything you need for your reading journey'
    }
  ];

  const carouselItems = [
    {
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=400&fit=crop',
      title: 'Welcome to YugaBookstore',
      subtitle: 'Your gateway to endless stories and knowledge'
    },
    {
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=400&fit=crop',
      title: 'Classic Literature',
      subtitle: 'Timeless stories that have shaped generations'
    },
    {
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&h=400&fit=crop',
      title: 'Modern Fiction',
      subtitle: 'Contemporary stories that reflect our world today'
    }
  ];

  return (
    <div style={{ width: '100%' }}>
      {/* Hero Carousel */}
      <Carousel autoplay style={{ marginBottom: 48 }}>
        {carouselItems.map((item, index) => (
          <div key={index}>
            <div
              style={{
                height: '400px',
                background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center'
              }}
            >
              <div>
                <Title level={1} style={{ color: 'white', marginBottom: 16 }}>
                  {item.title}
                </Title>
                <Paragraph style={{ color: 'white', fontSize: '18px', marginBottom: 32 }}>
                  {item.subtitle}
                </Paragraph>
                <Space>
                  <Button type="primary" size="large">
                    <Link to="/products" style={{ color: 'white' }}>
                      Browse Books
                    </Link>
                  </Button>
                  <Button size="large" style={{ color: 'white', borderColor: 'white' }}>
                    Learn More
                  </Button>
                </Space>
              </div>
            </div>
          </div>
        ))}
      </Carousel>

      {/* Statistics */}
      <Row gutter={[24, 24]} style={{ marginBottom: 48 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Books Available"
              value={15000}
              prefix={<BookOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Happy Readers"
              value={5000}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Books Sold"
              value={10000}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Average Rating"
              value={4.8}
              prefix={<StarOutlined />}
              suffix="/5"
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Features */}
      <Row gutter={[24, 24]} style={{ marginBottom: 48 }}>
        <Col span={24}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: 48 }}>
            Why Choose YugaBookstore?
          </Title>
        </Col>
        {features.map((feature, index) => (
          <Col xs={24} md={8} key={index}>
            <Card 
              style={{ 
                textAlign: 'center', 
                height: '100%',
                transition: 'all 0.3s ease'
              }}
              hoverable
            >
              <div style={{ marginBottom: 16 }}>
                {feature.icon}
              </div>
              <Title level={4}>{feature.title}</Title>
              <Paragraph style={{ color: '#666' }}>
                {feature.description}
              </Paragraph>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Call to Action */}
      <Row justify="center" style={{ marginBottom: 48 }}>
        <Col xs={24} md={16}>
          <Card 
            style={{ 
              textAlign: 'center',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
          >
            <Title level={2} style={{ color: 'white', marginBottom: 16 }}>
              Ready to Start Reading?
            </Title>
            <Paragraph style={{ color: 'white', fontSize: '16px', marginBottom: 24 }}>
              Join thousands of readers and discover amazing stories
            </Paragraph>
            <Space size="large">
              <Button 
                type="primary" 
                size="large" 
                icon={<BookOutlined />}
                style={{ background: 'white', color: '#667eea', border: 'none' }}
              >
                <Link to="/products" style={{ color: '#667eea' }}>
                  Browse Books
                </Link>
              </Button>
              <Button 
                size="large" 
                icon={<UserOutlined />}
                style={{ color: 'white', borderColor: 'white' }}
              >
                <Link to="/register" style={{ color: 'white' }}>
                  Join Our Community
                </Link>
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Home; 