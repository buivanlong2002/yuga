import api from './api';

class AuthService {
  // Login user
  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Register user
  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Validate token
  async validateToken(token) {
    try {
      const response = await api.post('/auth/validate', null, {
        params: { token }
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get username from token
  async getUsernameFromToken(token) {
    try {
      const response = await api.post('/auth/username', null, {
        params: { token }
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Logout user
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token');
  }

  // Get current user info
  getCurrentUser() {
    return {
      username: localStorage.getItem('username'),
      token: localStorage.getItem('token')
    };
  }

  // Set user session
  setUserSession(token, username) {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
  }

  // Handle API errors
  handleError(error) {
    if (error.response) {
      // Server responded with error status
      return {
        message: error.response.data?.message || 'An error occurred',
        status: error.response.status
      };
    } else if (error.request) {
      // Network error
      return {
        message: 'Network error. Please check your connection.',
        status: 0
      };
    } else {
      // Other error
      return {
        message: error.message || 'An unexpected error occurred',
        status: 0
      };
    }
  }
}

export default new AuthService(); 