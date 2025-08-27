import api from './api';

class CartService {
  // Get user's cart
  async getCart(userId) {
    try {
      const response = await api.get(`/cart/${userId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Add item to cart
  async addToCart(userId, productData) {
    try {
      const response = await api.post(`/cart/${userId}/add`, null, {
        params: productData
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update cart item quantity
  async updateQuantity(userId, productId, quantity) {
    try {
      const response = await api.put(`/cart/${userId}/update`, null, {
        params: { productId, quantity }
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Remove item from cart
  async removeFromCart(userId, productId) {
    try {
      const response = await api.delete(`/cart/${userId}/remove`, {
        params: { productId }
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Clear entire cart
  async clearCart(userId) {
    try {
      const response = await api.delete(`/cart/${userId}/clear`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get cart summary
  async getCartSummary(userId) {
    try {
      const response = await api.get(`/cart/${userId}/summary`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get current user ID
  getCurrentUserId() {
    return localStorage.getItem('username') || 'guest';
  }

  // Calculate cart total
  calculateCartTotal(cartItems) {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Calculate total items in cart
  calculateTotalItems(cartItems) {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  // Handle API errors
  handleError(error) {
    if (error.response) {
      return {
        message: error.response.data?.message || 'Failed to update cart',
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

export default new CartService(); 