import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Input, 
  Select, 
  Space, 
  Typography,
  Spin,
  Empty,
  message,
  Tag,
  Rate
} from 'antd';
import { 
  SearchOutlined, 
  ShoppingCartOutlined, 
  EyeOutlined,
  BookOutlined
} from '@ant-design/icons';
import productService from '../services/productService';
import cartService from '../services/cartService';

const { Search } = Input;
const { Option } = Select;
const { Title, Text } = Typography;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, selectedCategory]);

  const fetchProducts = async () => {
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      message.error('Failed to load books');
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    setFilteredProducts(filtered);
  };

  const handleAddToCart = async (product) => {
    try {
      const userId = cartService.getCurrentUserId();
      await cartService.addToCart(userId, {
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: 1
      });
      message.success('Book added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      message.error(error.message || 'Failed to add book to cart');
    }
  };

  const categories = [...new Set(products.map(product => product.category))];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <div style={{ marginTop: 16 }}>Loading books...</div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <Title level={2}>
          <BookOutlined style={{ marginRight: 8 }} />
          Our Book Collection
        </Title>
        <Text type="secondary">Discover amazing stories and knowledge</Text>
      </div>

      {/* Search and Filter */}
      <Card style={{ marginBottom: 24 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={12}>
            <Search
              placeholder="Search books by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="large"
              prefix={<SearchOutlined />}
            />
          </Col>
          <Col xs={24} md={8}>
            <Select
              placeholder="All Categories"
              value={selectedCategory}
              onChange={setSelectedCategory}
              size="large"
              style={{ width: '100%' }}
              allowClear
            >
              {categories.map(category => (
                <Option key={category} value={category}>{category}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} md={4}>
            <Text type="secondary">
              {filteredProducts.length} books found
            </Text>
          </Col>
        </Row>
      </Card>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <Row gutter={[24, 24]}>
          {filteredProducts.map(product => (
            <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
              <Card
                hoverable
                cover={
                  <img
                    alt={product.name}
                    src={product.imageUrl || 'https://via.placeholder.com/300x400'}
                    style={{ height: 300, objectFit: 'cover' }}
                  />
                }
                actions={[
                  <Button 
                    type="primary" 
                    icon={<ShoppingCartOutlined />}
                    onClick={() => handleAddToCart(product)}
                    block
                  >
                    Add to Cart
                  </Button>,
                  <Button 
                    icon={<EyeOutlined />}
                    onClick={() => window.location.href = `/products/${product.id}`}
                    block
                  >
                    View Details
                  </Button>
                ]}
              >
                <Card.Meta
                  title={
                    <div>
                      <div style={{ marginBottom: 8 }}>
                        <Text strong style={{ fontSize: '16px' }}>
                          {product.name}
                        </Text>
                      </div>
                      <Tag color="blue">{product.category}</Tag>
                    </div>
                  }
                  description={
                    <div>
                      <div style={{ marginBottom: 8 }}>
                        <Text type="secondary" ellipsis={{ rows: 2 }}>
                          {product.description}
                        </Text>
                      </div>
                      <div style={{ marginBottom: 8 }}>
                        <Rate disabled defaultValue={4.5} size="small" />
                        <Text type="secondary" style={{ marginLeft: 8 }}>
                          (4.5)
                        </Text>
                      </div>
                      <div>
                        <Text strong style={{ fontSize: '18px', color: '#1890ff' }}>
                          ${product.price}
                        </Text>
                        {product.stock > 0 ? (
                          <Text type="success" style={{ marginLeft: 8 }}>
                            In Stock ({product.stock})
                          </Text>
                        ) : (
                          <Text type="danger" style={{ marginLeft: 8 }}>
                            Out of Stock
                          </Text>
                        )}
                      </div>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span>
              No books found matching your criteria.
              <br />
              Try adjusting your search or filter.
            </span>
          }
        >
          <Button type="primary" onClick={() => {
            setSearchTerm('');
            setSelectedCategory('');
          }}>
            Clear Filters
          </Button>
        </Empty>
      )}
    </div>
  );
};

export default Products; 