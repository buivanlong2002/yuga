import api from './api';

class CheckoutService {
  // Process checkout
  async processCheckout(checkoutData) {
    try {
      const response = await api.post('/checkout/process', checkoutData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get user's orders
  async getUserOrders(userId) {
    try {
      const response = await api.get(`/checkout/orders/${userId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get order by ID
  async getOrderById(orderId) {
    try {
      const response = await api.get(`/checkout/orders/${orderId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update order status
  async updateOrderStatus(orderId, status) {
    try {
      const response = await api.put(`/checkout/orders/${orderId}/status`, null, {
        params: { status }
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Cancel order
  async cancelOrder(orderId) {
    try {
      const response = await api.delete(`/checkout/orders/${orderId}/cancel`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Validate checkout data
  validateCheckoutData(checkoutData) {
    const errors = [];

    if (!checkoutData.userId) {
      errors.push('User ID is required');
    }

    if (!checkoutData.items || checkoutData.items.length === 0) {
      errors.push('At least one item is required');
    }

    if (!checkoutData.shippingAddress) {
      errors.push('Shipping address is required');
    }

    if (!checkoutData.city) {
      errors.push('City is required');
    }

    if (!checkoutData.postalCode) {
      errors.push('Postal code is required');
    }

    if (!checkoutData.phone) {
      errors.push('Phone number is required');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Format order data for API
  formatOrderData(cartItems, shippingInfo) {
    return {
      userId: localStorage.getItem('username'),
      items: cartItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      })),
      shippingAddress: shippingInfo.shippingAddress,
      city: shippingInfo.city,
      postalCode: shippingInfo.postalCode,
      phone: shippingInfo.phone
    };
  }

  // Handle API errors
  handleError(error) {
    if (error.response) {
      return {
        message: error.response.data?.message || 'Checkout failed',
        status: error.response.status
      };
    } else if (error.request) {
      return {
        message: 'Network error. Please check your connection.',
        status: 0
      };
    } else {
      return {
        message: error.message || 'An unexpected error occurred',
        status: 0
      };
    }
  }
}

export default new CheckoutService(); 