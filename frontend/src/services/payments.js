import { loadStripe } from '@stripe/stripe-js';
import { PAYMENT_GATEWAYS, TEST_CARDS, PAYMENT_SIMULATION } from '../config/paymentGateways';

class PaymentService {
  constructor() {
    this.stripePromise = null;
    this.currentGateway = null;
  }

  // Initialize Stripe
  async initializeStripe() {
    if (!this.stripePromise) {
      this.stripePromise = loadStripe(PAYMENT_GATEWAYS.stripe.publishableKey);
    }
    return this.stripePromise;
  }

  // Get available gateways
  getAvailableGateways(currency) {
    return Object.entries(PAYMENT_GATEWAYS)
      .filter(([_, config]) => config.supportedCurrencies.includes(currency))
      .map(([id, config]) => ({ id, ...config }));
  }

  // Create payment intent with Stripe
  async createStripePayment(amount, currency, metadata = {}) {
    try {
      const stripe = await this.initializeStripe();
      
      // Mock API call - in real implementation, this would call your backend
      const mockResponse = {
        clientSecret: `pi_${Date.now()}_secret_${Math.random().toString(36).substr(2, 9)}`,
        paymentIntentId: `pi_${Date.now()}`,
        amount: amount,
        currency: currency,
        status: 'requires_payment_method',
        created: Date.now()
      };

      // For demo, simulate a payment method
      const paymentMethod = await this.simulateStripePaymentMethod();
      
      return {
        success: true,
        gateway: 'stripe',
        clientSecret: mockResponse.clientSecret,
        paymentIntentId: mockResponse.paymentIntentId,
        paymentMethod: paymentMethod,
        redirectUrl: null, // Stripe uses elements, not redirect
        metadata: mockResponse
      };
    } catch (error) {
      console.error('Stripe payment error:', error);
      return {
        success: false,
        error: 'Failed to initialize Stripe payment',
        gateway: 'stripe'
      };
    }
  }

  // Simulate Razorpay payment
  async createRazorpayPayment(amount, currency, metadata = {}) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderId = `order_${Date.now()}`;
        resolve({
          success: true,
          gateway: 'razorpay',
          orderId: orderId,
          amount: amount,
          currency: currency,
          redirectUrl: 'https://checkout.razorpay.com/v1/popup',
          metadata: {
            order_id: orderId,
            amount: amount * 100, // Razorpay uses paise
            currency: currency,
            receipt: `receipt_${Date.now()}`
          }
        });
      }, 1000);
    });
  }

  // Simulate PayPal payment
  async createPaypalPayment(amount, currency, metadata = {}) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          gateway: 'paypal',
          paymentId: `PAYID-${Date.now()}`,
          approvalUrl: 'https://www.sandbox.paypal.com/checkoutnow',
          redirectUrl: 'https://www.sandbox.paypal.com/checkoutnow',
          metadata: {
            intent: 'sale',
            payer: { payment_method: 'paypal' },
            transactions: [{
              amount: { total: amount, currency: currency },
              description: metadata.description || 'NGO Donation'
            }]
          }
        });
      }, 1000);
    });
  }

  // Main payment initiation method
  async initiatePayment(amount, currency = 'USD', gateway = 'stripe', metadata = {}) {
    this.currentGateway = gateway;
    
    const paymentData = {
      amount: parseFloat(amount),
      currency: currency.toUpperCase(),
      description: metadata.description || `Donation to NGO Campaign`,
      metadata: {
        ...metadata,
        timestamp: new Date().toISOString(),
        simulation: true // Mark as simulated payment
      }
    };

    switch (gateway) {
      case 'stripe':
        return await this.createStripePayment(paymentData.amount, paymentData.currency, paymentData);
      
      case 'razorpay':
        return await this.createRazorpayPayment(paymentData.amount, paymentData.currency, paymentData);
      
      case 'paypal':
        return await this.createPaypalPayment(paymentData.amount, paymentData.currency, paymentData);
      
      default:
        throw new Error(`Unsupported payment gateway: ${gateway}`);
    }
  }

  // Simulate payment confirmation (webhook simulation)
  async confirmPayment(paymentId, gateway = 'stripe') {
    // Simulate random payment outcome based on probabilities
    const rand = Math.random();
    let status;
    
    if (rand < PAYMENT_SIMULATION.success) {
      status = 'succeeded';
    } else if (rand < PAYMENT_SIMULATION.success + PAYMENT_SIMULATION.pending) {
      status = 'pending';
    } else {
      status = 'failed';
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const result = {
      id: paymentId,
      gateway: gateway,
      status: status,
      amount: 100, // Mock amount
      currency: 'usd',
      created: Date.now(),
      payment_method: this.getRandomPaymentMethod(),
      failure_message: status === 'failed' ? 'Card was declined' : null,
      receipt_url: status === 'succeeded' ? `https://dashboard.stripe.com/test/payments/${paymentId}` : null
    };

    return result;
  }

  // Simulate Stripe payment method creation
  async simulateStripePaymentMethod() {
    const cards = Object.values(TEST_CARDS);
    const randomCard = cards[Math.floor(Math.random() * cards.length)];
    
    return {
      id: `pm_${Date.now()}`,
      card: {
        brand: randomCard.type,
        last4: randomCard.number.slice(-4),
        exp_month: parseInt(randomCard.expiry.split('/')[0]),
        exp_year: parseInt('20' + randomCard.expiry.split('/')[1]),
        funding: 'credit'
      },
      type: 'card'
    };
  }

  // Get random payment method for simulation
  getRandomPaymentMethod() {
    const methods = ['card', 'netbanking', 'upi', 'wallet'];
    return methods[Math.floor(Math.random() * methods.length)];
  }

  // Get test card information
  getTestCards() {
    return TEST_CARDS;
  }

  // Get gateway instructions
  getGatewayInstructions(gateway) {
    return PAYMENT_GATEWAYS[gateway]?.instructions || 'Use test mode for payments';
  }

  // Validate payment amount
  validateAmount(amount, currency) {
    const minAmounts = {
      'USD': 1,
      'EUR': 1,
      'GBP': 1,
      'INR': 10
    };
    
    const minAmount = minAmounts[currency] || 1;
    
    if (amount < minAmount) {
      return {
        valid: false,
        message: `Minimum amount is ${minAmount} ${currency}`
      };
    }
    
    if (amount > 1000000) { // Max $1,000,000 for demo
      return {
        valid: false,
        message: 'Amount exceeds maximum limit'
      };
    }
    
    return { valid: true };
  }
}

// Create instance and export
const paymentService = new PaymentService();
export default paymentService;