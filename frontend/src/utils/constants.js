export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

export const DONATION_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
};

export const PAYMENT_GATEWAYS = [
  { id: 'stripe', name: 'Stripe' },
  { id: 'razorpay', name: 'Razorpay' },
  { id: 'paypal', name: 'PayPal Sandbox' },
];

export const CAMPAIGNS = [
  { id: 'education', name: 'Education for All' },
  { id: 'health', name: 'Healthcare Initiative' },
  { id: 'environment', name: 'Environmental Protection' },
  { id: 'poverty', name: 'Poverty Alleviation' },
];