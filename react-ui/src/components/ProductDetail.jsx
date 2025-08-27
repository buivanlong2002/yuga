import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Typography,
  Spin,
  Alert,
  message,
  InputNumber,
  Space,
  Tag,
  Rate,
  Divider,
  Descriptions
} from 'antd';
import { 
  ShoppingCartOutlined, 
  ArrowLeftOutlined,
  StarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';
import productService from '../services/productService';
import cartService from '../services/cartService';

const { Title, Text, Paragraph } = Typography;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const data = await productService.getProductById(id);
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product:', error);
      setError('Failed to load product');
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      const userId = cartService.getCurrentUserId();
      await cartService.addToCart(userId, {
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: quantity
      });
      message.success('Product added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      message.error(error.message || 'Failed to add product to cart');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <div style={{ marginTop: 16 }}>Loading product...</div>
      </div>
    );
  }

  if (error || !product) {
    return <Alert message="Error" description={error || 'Product not found'} type="error" showIcon />;
  }

  return (
    <div style={{ width: '100%' }}>
      {/* Back Button */}
      <Button 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate('/products')}
        style={{ marginBottom: 24 }}
      >
        Back to Products
      </Button>

      <Row gutter={[48, 24]}>
        {/* Product Image */}
        <Col xs={24} md={12}>
          <Card>
            <img 
              src={product.imageUrl || 'https://via.placeholder.com/500x500'} 
              alt={product.name}
              style={{ 
                width: '100%', 
                height: 'auto',
                borderRadius: 8
              }}
            />
          </Card>
        </Col>
        
        {/* Product Info */}
        <Col xs={24} md={12}>
          <Card>
            <div style={{ marginBottom: 24 }}>
              <Title level={2} style={{ marginBottom: 8 }}>
                {product.name}
              </Title>
              
              <Space style={{ marginBottom: 16 }}>
                <Tag color="blue">{product.category}</Tag>
                <Rate disabled defaultValue={4.5} />
                <Text type="secondary">(4.5)</Text>
              </Space>
              
              <Title level={3} style={{ color: '#1890ff', marginBottom: 16 }}>
                ${product.price}
              </Title>
              
              <Paragraph style={{ fontSize: '16px', lineHeight: 1.6 }}>
                {product.description}
              </Paragraph>
            </div>

            <Divider />

            {/* Stock Status */}
            <div style={{ marginBottom: 24 }}>
              {product.stock > 0 ? (
                <Space>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                  <Text type="success">In Stock ({product.stock} available)</Text>
                </Space>
              ) : (
                <Space>
                  <CloseCircleOutlined style={{ color: '#ff4d4f' }} />
                  <Text type="danger">Out of Stock</Text>
                </Space>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <div style={{ marginBottom: 24 }}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <Text strong>Quantity:</Text>
                </div>
                <InputNumber
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={setQuantity}
                  size="large"
                  style={{ width: 120 }}
                />
              </Space>
            </div>

            <Space direction="vertical" style={{ width: '100%' }}>
              <Button 
                type="primary" 
                size="large"
                icon={<ShoppingCartOutlined />}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                block
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
              
              <Button 
                size="large"
                onClick={() => navigate('/products')}
                block
              >
                Continue Shopping
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Product Details */}
      <Row style={{ marginTop: 48 }}>
        <Col span={24}>
          <Card title="Product Details">
            <Descriptions bordered column={{ xs: 1, sm: 2, md: 3 }}>
              <Descriptions.Item label="Product ID">{product.id}</Descriptions.Item>
              <Descriptions.Item label="Category">{product.category}</Descriptions.Item>
              <Descriptions.Item label="Price">${product.price}</Descriptions.Item>
              <Descriptions.Item label="Stock">{product.stock} units</Descriptions.Item>
              <Descriptions.Item label="Rating">
                <Rate disabled defaultValue={4.5} />
                <Text type="secondary" style={{ marginLeft: 8 }}>4.5/5</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                {product.stock > 0 ? (
                  <Tag color="success">Available</Tag>
                ) : (
                  <Tag color="error">Out of Stock</Tag>
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ProductDetail; 