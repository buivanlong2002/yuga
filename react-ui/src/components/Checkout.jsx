import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Form, 
  Input, 
  Alert, 
  Typography,
  Spin,
  message,
  Divider,
  Space,
  Statistic,
  Steps
} from 'antd';
import { 
  ShoppingCartOutlined,
  UserOutlined,
  EnvironmentOutlined,
  CreditCardOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import cartService from '../services/cartService';
import checkoutService from '../services/checkoutService';

const { Title, Text } = Typography;
const { Step } = Steps;

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  const userId = cartService.getCurrentUserId();

  useEffect(() => {
    if (!userId || userId === 'guest') {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [userId, navigate]);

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

  const onFinish = async (values) => {
    setProcessing(true);
    setError('');

    try {
      // Validate checkout data
      const checkoutData = checkoutService.formatOrderData(cartItems, values);
      const validation = checkoutService.validateCheckoutData(checkoutData);
      
      if (!validation.isValid) {
        setError(validation.errors.join(', '));
        setProcessing(false);
        return;
      }

      const response = await checkoutService.processCheckout(checkoutData);
      
      if (response) {
        message.success('Order placed successfully! Order ID: ' + response.orderId);
        navigate('/');
      }
    } catch (error) {
      setError(error.message || 'Checkout failed. Please try again.');
    } finally {
      setProcessing(false);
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
        <div style={{ marginTop: 16 }}>Loading checkout...</div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Alert
        message="Empty Cart"
        description="Your cart is empty. Please add some products before checkout."
        type="info"
        showIcon
        action={
          <Button size="small" type="primary" onClick={() => navigate('/products')}>
            Continue Shopping
          </Button>
        }
      />
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <Title level={2}>
          <ShoppingCartOutlined style={{ marginRight: 8 }} />
          Checkout
        </Title>
        <Text type="secondary">
          Complete your purchase
        </Text>
      </div>

      {error && (
        <Alert
          message="Checkout Error"
          description={error}
          type="error"
          showIcon
          style={{ marginBottom: 24 }}
        />
      )}

      <Row gutter={[24, 24]}>
        {/* Checkout Form */}
        <Col xs={24} lg={16}>
          <Card title="Shipping Information">
            <Steps current={currentStep} style={{ marginBottom: 32 }}>
              <Step title="Shipping" icon={<EnvironmentOutlined />} />
              <Step title="Review" icon={<UserOutlined />} />
              <Step title="Payment" icon={<CreditCardOutlined />} />
            </Steps>

            <Form
              name="checkout"
              onFinish={onFinish}
              layout="vertical"
              size="large"
            >
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="shippingAddress"
                    label="Shipping Address"
                    rules={[
                      { required: true, message: 'Please input your shipping address!' }
                    ]}
                  >
                    <Input.TextArea
                      rows={3}
                      placeholder="Enter your full shipping address"
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="city"
                    label="City"
                    rules={[
                      { required: true, message: 'Please input your city!' }
                    ]}
                  >
                    <Input placeholder="City" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="postalCode"
                    label="Postal Code"
                    rules={[
                      { required: true, message: 'Please input your postal code!' }
                    ]}
                  >
                    <Input placeholder="Postal Code" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="phone"
                    label="Phone Number"
                    rules={[
                      { required: true, message: 'Please input your phone number!' }
                    ]}
                  >
                    <Input placeholder="Phone Number" />
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

              <Space direction="vertical" style={{ width: '100%' }}>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={processing}
                  icon={<CheckCircleOutlined />}
                  size="large"
                  block
                >
                  {processing ? 'Processing Order...' : 'Place Order'}
                </Button>
                
                <Button 
                  size="large"
                  onClick={() => navigate('/cart')}
                  block
                >
                  Back to Cart
                </Button>
              </Space>
            </Form>
          </Card>
        </Col>

        {/* Order Summary */}
        <Col xs={24} lg={8}>
          <Card title="Order Summary">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Statistic
                title="Items"
                value={calculateTotalItems()}
                prefix={<ShoppingCartOutlined />}
              />
              
              <Divider />
              
              {cartItems.map(item => (
                <div key={item.id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 0'
                }}>
                  <div>
                    <Text strong>{item.productName}</Text>
                    <br />
                    <Text type="secondary">Qty: {item.quantity}</Text>
                  </div>
                  <Text>${(item.price * item.quantity).toFixed(2)}</Text>
                </div>
              ))}
              
              <Divider />
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <Text strong>Total:</Text>
                <Text strong style={{ fontSize: '18px', color: '#1890ff' }}>
                  ${calculateTotal().toFixed(2)}
                </Text>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Checkout; 