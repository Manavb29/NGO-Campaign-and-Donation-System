class AuthService {
  login(token, userData) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    
    // Return mock user for testing if none exists
    return {
      id: 'mock_user_001',
      email: 'test@example.com',
      full_name: 'Test User',
      role: 'user',
    };
  }

  getToken() {
    return localStorage.getItem('token') || 'mock_jwt_token';
  }

  isAuthenticated() {
    return true; // Always authenticated for demo
  }

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === 'admin';
  }
}

export default new AuthService();