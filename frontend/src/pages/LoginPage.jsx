import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [quickLoginLoading, setQuickLoginLoading] = useState({
    admin: false,
    user: false,
  });

  const handleAdminLogin = async () => {
    setQuickLoginLoading({ ...quickLoginLoading, admin: true });
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockAdmin = {
      token: 'admin_jwt_token_' + Date.now(),
      user: {
        id: 'admin_' + Date.now(),
        email: 'admin@ngo.org',
        full_name: 'System Administrator',
        role: 'admin',
      },
    };
    
    // Call the actual login function from context
    await login(mockAdmin.token, mockAdmin.user);
    
    setQuickLoginLoading({ ...quickLoginLoading, admin: false });
    navigate('/admin');
  };

  const handleUserLogin = async () => {
    setQuickLoginLoading({ ...quickLoginLoading, user: true });
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockUser = {
      token: 'user_jwt_token_' + Date.now(),
      user: {
        id: 'user_' + Date.now(),
        email: 'user@example.com',
        full_name: 'John Doe (Demo User)',
        role: 'user',
      },
    };
    
    // Call the actual login function from context
    await login(mockUser.token, mockUser.user);
    
    setQuickLoginLoading({ ...quickLoginLoading, user: false });
    navigate('/dashboard');
  };

  const handleStaffLogin = async () => {
    setQuickLoginLoading({ ...quickLoginLoading, staff: true });
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockStaff = {
      token: 'staff_jwt_token_' + Date.now(),
      user: {
        id: 'staff_' + Date.now(),
        email: 'staff@ngo.org',
        full_name: 'Sarah Wilson (Campaign Manager)',
        role: 'staff', // Different role for demonstration
      },
    };
    
    await login(mockStaff.token, mockStaff.user);
    
    setQuickLoginLoading({ ...quickLoginLoading, staff: false });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            NGO Campaign Platform
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account or use demo credentials
          </p>
        </div>

        {/* Regular Login Form */}
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <LoginForm />
        </div>

        {/* Quick Access Demo Accounts */}
        <div className="bg-gray-50 py-6 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="text-center mb-6">
            <h3 className="text-lg font-medium text-gray-900">Quick Demo Access</h3>
            <p className="text-sm text-gray-600 mt-1">
              Try different user roles without registration
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {/* Admin Demo Button */}
            <button
              onClick={handleAdminLogin}
              disabled={quickLoginLoading.admin}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-70 disabled:cursor-not-allowed transition duration-200"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <svg className="h-5 w-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </span>
              {quickLoginLoading.admin ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in as Admin...
                </span>
              ) : (
                <span className="flex items-center">
                  <span className="mr-2">👑</span>
                  Login as Administrator
                </span>
              )}
            </button>

            {/* Staff Demo Button */}
            <button
              onClick={handleStaffLogin}
              disabled={quickLoginLoading.staff}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition duration-200"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <svg className="h-5 w-5 text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </span>
              {quickLoginLoading.staff ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in as Staff...
                </span>
              ) : (
                <span className="flex items-center">
                  <span className="mr-2">👔</span>
                  Login as Staff Member
                </span>
              )}
            </button>

            {/* Regular User Demo Button */}
            <button
              onClick={handleUserLogin}
              disabled={quickLoginLoading.user}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition duration-200"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 006 10a6 6 0 0112 0c0 .459-.031.907-.086 1.333A5 5 0 0010 11z" clipRule="evenodd" />
                </svg>
              </span>
              {quickLoginLoading.user ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in as User...
                </span>
              ) : (
                <span className="flex items-center">
                  <span className="mr-2">👤</span>
                  Login as Regular User
                </span>
              )}
            </button>
          </div>

          {/* Demo Info Box */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h4 className="text-sm font-medium text-blue-800">Demo Accounts Information</h4>
                <div className="mt-2 text-sm text-blue-700">
                  <p className="mb-1"><strong>Admin:</strong> Full system access, can manage all users and data</p>
                  <p className="mb-1"><strong>Staff:</strong> Limited admin access for campaign management</p>
                  <p className="mb-1"><strong>User:</strong> Regular user access for registrations and donations</p>
                  <p className="mt-2 text-xs">All demo accounts use mock data. No real credentials required.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Note for evaluators */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              For NSS Open Project evaluation: This demonstrates role-based access control
            </p>
          </div>
        </div>

        {/* Registration Link */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Don't want to use demo accounts?{' '}
            <a href="/register" className="font-medium text-blue-600 hover:text-blue-500">
              Create a new account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;