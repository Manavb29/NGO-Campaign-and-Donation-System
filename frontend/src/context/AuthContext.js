import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/auth';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (token, userData) => {
    try {
      authService.login(token, userData);
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: 'Login failed' 
      };
    }
  };

  const register = async (userData) => {
    try {
      const mockUser = {
        id: 'user_' + Date.now(),
        email: userData.email,
        full_name: userData.full_name,
        role: 'user', // New registrations are always regular users
      };
      
      const mockToken = 'user_token_' + Date.now();
      authService.login(mockToken, mockUser);
      setUser(mockUser);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: 'Registration failed' 
      };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // Helper function to switch roles (for demo purposes)
  const switchRole = (role) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      role: role
    };
    
    updateUser(updatedUser);
    return updatedUser;
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    switchRole,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isStaff: user?.role === 'staff',
    isUser: user?.role === 'user',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};