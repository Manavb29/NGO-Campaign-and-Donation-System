import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Mock data for development
const mockRegistrations = [
  {
    id: 'reg_001',
    campaign_name: 'Education for All',
    registration_date: '2024-01-15T10:30:00Z',
    registration_data: { campaign: 'education', agree_to_terms: true },
  },
  {
    id: 'reg_002',
    campaign_name: 'Healthcare Initiative',
    registration_date: '2024-01-10T14:20:00Z',
    registration_data: { campaign: 'health', agree_to_terms: true },
  },
];

const mockDonations = [
  {
    id: 'don_001',
    amount: 100,
    currency: 'USD',
    status: 'success',
    campaign_name: 'Education for All',
    payment_gateway: 'stripe',
    gateway_transaction_id: 'txn_123456789',
    created_at: '2024-01-16T09:15:00Z',
    message: 'Happy to support education!',
  },
  {
    id: 'don_002',
    amount: 50,
    currency: 'USD',
    status: 'pending',
    campaign_name: 'Healthcare Initiative',
    payment_gateway: 'razorpay',
    gateway_transaction_id: 'rzp_txn_987654',
    created_at: '2024-01-12T16:45:00Z',
    message: '',
  },
];

const mockAdminMetrics = {
  totalRegistrations: 125,
  totalDonations: 89,
  totalAmount: 12500.50,
  successRate: 78,
  donationStatus: [
    { status: 'success', count: 70, percentage: 78 },
    { status: 'pending', count: 12, percentage: 13 },
    { status: 'failed', count: 7, percentage: 8 },
  ],
  recentActivity: [
    { action: 'New registration', user: 'John Doe', time: '10 min ago' },
    { action: 'Donation received', user: 'Jane Smith', time: '25 min ago' },
    { action: 'User registered', user: 'Bob Wilson', time: '1 hour ago' },
  ],
};

// Mock responses for development
const mockAPI = {
  get: (url) => {
    console.log('Mock GET:', url);
    
    if (url.includes('/users/me/registrations')) {
      return Promise.resolve({ data: mockRegistrations });
    }
    
    if (url.includes('/users/me/donations')) {
      return Promise.resolve({ data: mockDonations });
    }
    
    if (url.includes('/admin/metrics')) {
      return Promise.resolve({ data: mockAdminMetrics });
    }
    
    if (url.includes('/admin/registrations')) {
      return Promise.resolve({ data: mockRegistrations });
    }
    
    if (url.includes('/admin/donations')) {
      return Promise.resolve({ data: mockDonations });
    }
    
    return Promise.resolve({ data: [] });
  },
  
  post: (url, data) => {
    console.log('Mock POST:', url, data);
    
    if (url.includes('/auth/login')) {
      const mockUser = {
        id: 'user_001',
        email: data.email,
        full_name: 'Test User',
        role: data.email.includes('admin') ? 'admin' : 'user',
      };
      
      localStorage.setItem('token', 'mock_jwt_token');
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      return Promise.resolve({
        data: {
          token: 'mock_jwt_token',
          user: mockUser,
        },
      });
    }
    
    if (url.includes('/auth/register')) {
      const mockUser = {
        id: 'user_' + Date.now(),
        email: data.email,
        full_name: data.full_name,
        role: 'user',
      };
      
      localStorage.setItem('token', 'mock_jwt_token');
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      return Promise.resolve({
        data: {
          token: 'mock_jwt_token',
          user: mockUser,
        },
      });
    }
    
    if (url.includes('/registrations')) {
      const newRegistration = {
        id: 'reg_' + Date.now(),
        campaign_name: 'New Campaign',
        registration_date: new Date().toISOString(),
        registration_data: data,
      };
      
      mockRegistrations.unshift(newRegistration);
      return Promise.resolve({ data: newRegistration });
    }
    
    if (url.includes('/donations')) {
      const newDonation = {
        id: 'don_' + Date.now(),
        amount: data.amount,
        currency: data.currency,
        status: 'pending',
        campaign_name: 'General Donation',
        payment_gateway: data.payment_gateway,
        gateway_transaction_id: 'txn_' + Date.now(),
        created_at: new Date().toISOString(),
        message: data.metadata?.message || '',
      };
      
      mockDonations.unshift(newDonation);
      return Promise.resolve({ data: newDonation });
    }
    
    return Promise.resolve({ data: { success: true } });
  },
};

// Use mock API in development if no backend
const useMockAPI = !process.env.NODE_ENV === 'production' && !API_BASE_URL.includes('localhost:5000');

const apiWithMock = useMockAPI ? mockAPI : api;

export const authAPI = {
  login: (email, password) => apiWithMock.post('/auth/login', { email, password }),
  register: (userData) => apiWithMock.post('/auth/register', userData),
  getMe: () => apiWithMock.get('/auth/me'),
};

export const registrationAPI = {
  create: (data) => apiWithMock.post('/registrations', data),
  getMyRegistrations: () => apiWithMock.get('/users/me/registrations'),
  getById: (id) => apiWithMock.get(`/registrations/${id}`),
};

export const donationAPI = {
  create: (data) => apiWithMock.post('/donations', data),
  getMyDonations: () => apiWithMock.get('/users/me/donations'),
  getStatus: (id) => apiWithMock.get(`/donations/${id}/status`),
  update: (id, data) => apiWithMock.put(`/donations/${id}`, data),
};

export const adminAPI = {
  getMetrics: (params) => apiWithMock.get('/admin/metrics', { params }),
  getRegistrations: (params) => apiWithMock.get('/admin/registrations', { params }),
  getDonations: (params) => apiWithMock.get('/admin/donations', { params }),
  exportRegistrations: (params) => Promise.resolve({ data: 'Mock export data' }),
  exportDonations: (params) => Promise.resolve({ data: 'Mock export data' }),
};

export default apiWithMock;