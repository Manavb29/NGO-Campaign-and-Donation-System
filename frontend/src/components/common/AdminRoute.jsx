import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, isStaff, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Allow both admin and staff to access admin panel
  // You can change this to only isAdmin if you want stricter control
  if (!isAdmin && !isStaff) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default AdminRoute;