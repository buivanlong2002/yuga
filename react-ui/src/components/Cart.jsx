import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Typography,
  Spin,
  Alert,
  message,
  Empty,
  InputNumber,
  Space,
  Divider,
  Statistic
} from 'antd';
import { 
  ShoppingCartOutlined,
  DeleteOutlined,
  ClearOutlined,
  ArrowRightOutlined,
  ShoppingOutlined
} from '@ant-design/icons';
import cartService from '../services/cartService';

const { Title, Text } = Typography;

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const userId = cartService.getCurrentUserId();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await cartService.getCart(userId);
      setCartItems(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cart:', error);
      setError('Failed to load cart');
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    try {
      await cartService.updateQuantity(userId, productId, newQuantity);
      fetchCart();
      message.success('Quantity updated');
    } catch (error) {
      console.error('Error updating quantity:', error);
      message.error('Failed to update quantity');
    }
  };

  const removeItem = async (productId) => {
    try {
      await cartService.removeFromCart(userId, productId);
      fetchCart();
      message.success('Item removed from cart');
    } catch (error) {
      console.error('Error removing item:', error);
      message.error('Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart(userId);
      setCartItems([]);
      message.success('Cart cleared');
    } catch (error) {
      console.error('Error clearing cart:', error);
      message.error('Failed to clear cart');
    }
  };

  const calculateTotal = () => {
    return cartService.calculateCartTotal(cartItems);
  };

  const calculateTotalItems = () => {
    return cartService.calculateTotalItems(cartItems);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <div style={{ marginTop: 16 }}>Loading cart...</div>
      </div>
    );
  }

  if (error) {
    return <Alert message="Error" description={error} type="error" showIcon />;
  }

  return (
    <div style={{ width: '100%' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <Title level={2}>
          <ShoppingCartOutlined style={{ marginRight: 8 }} />
          Shopping Cart
        </Title>
        <Text type="secondary">
          Review your items and proceed to checkout
        </Text>
      </div>

      {cartItems.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Your cart is empty"
        >
          <Button 
            type="primary" 
            size="large"
            icon={<ShoppingOutlined />}
            onClick={() => navigate('/products')}
          >
            Start Shopping
          </Button>
        </Empty>
      ) : (
        <Row gutter={[24, 24]}>
          {/* Cart Items */}
          <Col xs={24} lg={16}>
            <Card title={`Cart Items (${calculateTotalItems()})`}>
              {cartItems.map(item => (
                <Card 
                  key={item.id} 
                  style={{ marginBottom: 16 }}
                  size="small"
                >
                  <Row gutter={16} align="middle">
                    <Col xs={24} sm={6}>
                      <img 
                        src={item.productImageUrl || 'https://via.placeholder.com/80x80'} 
                        alt={item.productName}
                        style={{ 
                          width: '100%', 
                          height: 80, 
                          objectFit: 'cover',
                          borderRadius: 4
                        }}
                      />
                    </Col>
                    <Col xs={24} sm={8}>
                      <Title level={5} style={{ marginBottom: 4 }}>
                        {item.productName}
                      </Title>
                      <Text type="secondary">
                        Price: ${item.price}
                      </Text>
                    </Col>
                    <Col xs={24} sm={4}>
                      <div style={{ marginBottom: 8 }}>
                        <Text strong>Quantity:</Text>
                      </div>
                      <InputNumber
                        min={1}
                        max={99}
                        value={item.quantity}
                        onChange={(value) => updateQuantity(item.productId, value)}
                        size="small"
                      />
                    </Col>
                    <Col xs={24} sm={4}>
                      <div style={{ marginBottom: 8 }}>
                        <Text strong>Total:</Text>
                      </div>
                      <Text strong style={{ color: '#1890ff' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </Text>
                    </Col>
                    <Col xs={24} sm={2}>
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => removeItem(item.productId)}
                        size="small"
                      />
                    </Col>
                  </Row>
                </Card>
              ))}
              
              <Divider />
              
              <div style={{ textAlign: 'right' }}>
                <Button 
                  danger 
                  icon={<ClearOutlined />}
                  onClick={clearCart}
                >
                  Clear Cart
                </Button>
              </div>
            </Card>
          </Col>

          {/* Order Summary */}
          <Col xs={24} lg={8}>
            <Card title="Order Summary">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Row justify="space-between">
                  <Text>Items ({calculateTotalItems()}):</Text>
                  <Text>${calculateTotal().toFixed(2)}</Text>
                </Row>
                
                <Divider />
                
                <Row justify="space-between">
                  <Text strong>Total:</Text>
                  <Text strong style={{ fontSize: '18px', color: '#1890ff' }}>
                    ${calculateTotal().toFixed(2)}
                  </Text>
                </Row>
                
                <Button 
                  type="primary" 
                  size="large"
                  icon={<ArrowRightOutlined />}
                  onClick={() => navigate('/checkout')}
                  block
                >
                  Proceed to Checkout
                </Button>
                
                <Button 
                  size="large"
                  icon={<ShoppingOutlined />}
                  onClick={() => navigate('/products')}
                  block
                >
                  Continue Shopping
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default Cart; 