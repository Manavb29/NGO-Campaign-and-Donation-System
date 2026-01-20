// Fake API keys for sandbox/demo purposes
export const PAYMENT_GATEWAYS = {
  stripe: {
    name: 'Stripe',
    testMode: true,
    publishableKey: 'pk_test_51Np8G8SAy7BmM3l7FakeKeyForDemo1234567890', // FAKE KEY
    secretKey: 'sk_test_51Np8G8SAy7BmM3l7FakeSecretKeyForDemo987654321', // FAKE KEY
    webhookSecret: 'whsec_FakeWebhookSecretForDemoTesting12345', // FAKE KEY
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'CAD', 'AUD'],
    description: 'Stripe Test Mode - Use demo cards below',
    instructions: `Test Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
Postal Code: Any 5 digits`
  },
  razorpay: {
    name: 'Razorpay',
    testMode: true,
    keyId: 'rzp_test_FakeKeyIdForDemo12345', // FAKE KEY
    keySecret: 'FakeKeySecretForDemoTesting67890', // FAKE KEY
    supportedCurrencies: ['INR', 'USD'],
    description: 'Razorpay Sandbox - Test credentials',
    instructions: 'Use test mode for all transactions'
  },
  paypal: {
    name: 'PayPal',
    testMode: true,
    clientId: 'ASbFakeClientIdForDemoSandbox123456789', // FAKE KEY
    clientSecret: 'EFakeClientSecretForDemoTesting987654321', // FAKE KEY
    supportedCurrencies: ['USD', 'EUR', 'GBP'],
    description: 'PayPal Sandbox - Test environment',
    instructions: 'Use sandbox buyer account for testing'
  }
};

// Demo credit cards for testing
export const TEST_CARDS = {
  visa: {
    number: '4242 4242 4242 4242',
    expiry: '12/34',
    cvc: '123',
    type: 'visa',
    description: 'Visa (successful payment)'
  },
  visa_decline: {
    number: '4000 0000 0000 0002',
    expiry: '12/34',
    cvc: '123',
    type: 'visa',
    description: 'Visa (card declined)'
  },
  mastercard: {
    number: '5555 5555 5555 4444',
    expiry: '12/34',
    cvc: '123',
    type: 'mastercard',
    description: 'Mastercard (successful)'
  },
  amex: {
    number: '3782 822463 10005',
    expiry: '12/34',
    cvc: '1234',
    type: 'amex',
    description: 'American Express'
  }
};

// Payment status simulation probabilities (for demo)
export const PAYMENT_SIMULATION = {
  success: 0.7,    // 70% success rate
  pending: 0.2,    // 20% pending
  failed: 0.1      // 10% failed
};

// Payment methods
export const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
  { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
  { id: 'upi', name: 'UPI', icon: '📱' },
  { id: 'wallet', name: 'Wallet', icon: '👛' }
];