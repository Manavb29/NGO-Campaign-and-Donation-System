import React, { useState } from 'react';
import { donationAPI } from '../../services/api';
import paymentService from '../../services/payments';
import { validateAmount } from '../../utils/validators';
import { formatCurrency } from '../../utils/formatters';
import { PAYMENT_GATEWAYS } from '../../config/paymentGateways';
import LoadingSpinner from '../common/LoadingSpinner';
import PaymentGatewaySelector from '../payment/PaymentGatewaySelector';
import StripePaymentElement from '../payment/StripePaymentElement';

const DonationForm = ({ registrations, onSuccess }) => {
  const [formData, setFormData] = useState({
    registration_id: '',
    amount: '',
    currency: 'USD',
    payment_gateway: 'stripe',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [paymentStep, setPaymentStep] = useState('details'); // 'details' or 'payment'
  const [paymentResult, setPaymentResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Auto-switch gateway based on currency
    if (name === 'currency') {
      const supportedGateways = Object.keys(PAYMENT_GATEWAYS).filter(
        gateway => PAYMENT_GATEWAYS[gateway].supportedCurrencies.includes(value)
      );
      if (supportedGateways.length > 0 && !supportedGateways.includes(formData.payment_gateway)) {
        setFormData(prev => ({ ...prev, payment_gateway: supportedGateways[0] }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.amount || !validateAmount(formData.amount)) {
      newErrors.amount = 'Please enter a valid amount (greater than 0)';
    }
    
    const amountValidation = paymentService.validateAmount(
      parseFloat(formData.amount || 0), 
      formData.currency
    );
    if (!amountValidation.valid) {
      newErrors.amount = amountValidation.message;
    }
    
    return newErrors;
  };

  const handlePaymentSuccess = async (paymentData) => {
    try {
      // 1. Create donation record
      const donationResponse = await donationAPI.create({
        registration_id: formData.registration_id || null,
        amount: parseFloat(formData.amount),
        currency: formData.currency,
        payment_gateway: formData.payment_gateway,
        gateway_transaction_id: paymentData.id,
        status: paymentData.status,
        metadata: {
          message: formData.message,
          payment_data: paymentData,
          timestamp: new Date().toISOString(),
        }
      });

      const donation = donationResponse.data;
      onSuccess(donation);
      
      setPaymentResult({
        success: true,
        donation: donation,
        payment: paymentData
      });
      
      setPaymentStep('complete');
      
    } catch (error) {
      console.error('Donation save error:', error);
      setErrors({ general: 'Failed to save donation record.' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setPaymentStep('payment');
  };

  const handleGatewaySelect = (gatewayId) => {
    setFormData(prev => ({ ...prev, payment_gateway: gatewayId }));
  };

  const quickAmounts = [10, 25, 50, 100, 250, 500];

  // Render payment step
  if (paymentStep === 'payment') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Complete Payment</h2>
            <button
              type="button"
              onClick={() => setPaymentStep('details')}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              ← Back to details
            </button>
          </div>
          
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Payment Summary</p>
                <p className="text-2xl font-bold">{formatCurrency(formData.amount, formData.currency)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Gateway</p>
                <p className="font-medium">{PAYMENT_GATEWAYS[formData.payment_gateway].name}</p>
              </div>
            </div>
          </div>
          
          {/* Payment Gateway Component */}
          {formData.payment_gateway === 'stripe' ? (
            <StripePaymentElement
              amount={parseFloat(formData.amount)}
              currency={formData.currency}
              onSuccess={handlePaymentSuccess}
              onCancel={() => setPaymentStep('details')}
            />
          ) : (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">
                {formData.payment_gateway === 'razorpay' ? '🇮🇳' : '🔵'}
              </div>
              <h3 className="text-xl font-bold mb-2">
                {PAYMENT_GATEWAYS[formData.payment_gateway].name} Integration
              </h3>
              <p className="text-gray-600 mb-6">
                This would redirect to {PAYMENT_GATEWAYS[formData.payment_gateway].name}'s 
                payment page in a real implementation.
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={async () => {
                    setLoading(true);
                    // Simulate payment
                    const result = await paymentService.confirmPayment(
                      `demo_${Date.now()}`,
                      formData.payment_gateway
                    );
                    
                    handlePaymentSuccess({
                      id: result.id,
                      status: result.status,
                      amount: formData.amount,
                      currency: formData.currency,
                      gateway: formData.payment_gateway,
                      metadata: result
                    });
                    setLoading(false);
                  }}
                  className="btn-primary px-8 py-3"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <LoadingSpinner size="small" />
                      <span className="ml-2">Simulating Payment...</span>
                    </>
                  ) : (
                    `Simulate ${PAYMENT_GATEWAYS[formData.payment_gateway].name} Payment`
                  )}
                </button>
                
                <button
                  onClick={() => setPaymentStep('details')}
                  className="btn-secondary"
                >
                  Try Different Gateway
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Render completion step
  if (paymentStep === 'complete' && paymentResult) {
    return (
      <div className="max-w-md mx-auto">
        <div className="card text-center">
          <div className={`text-6xl mb-4 ${
            paymentResult.success ? 'text-green-500' : 'text-red-500'
          }`}>
            {paymentResult.success ? '✅' : '❌'}
          </div>
          
          <h2 className="text-2xl font-bold mb-4">
            {paymentResult.success ? 'Payment Successful!' : 'Payment Failed'}
          </h2>
          
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <p className="font-medium text-lg mb-2">
              {formatCurrency(paymentResult.donation.amount, paymentResult.donation.currency)}
            </p>
            <p className="text-sm text-gray-600">
              Transaction ID: {paymentResult.donation.gateway_transaction_id?.substring(0, 15)}...
            </p>
            <p className="text-sm text-gray-600">
              Status: <span className="font-medium capitalize">{paymentResult.donation.status}</span>
            </p>
          </div>
          
          <p className="text-gray-600 mb-6">
            {paymentResult.success 
              ? 'Your donation has been recorded successfully. Thank you for your support!'
              : 'The payment could not be processed. Please try again or use a different payment method.'
            }
          </p>
          
          <div className="space-y-3">
            <button
              onClick={() => {
                setPaymentStep('details');
                setFormData({
                  registration_id: '',
                  amount: '',
                  currency: 'USD',
                  payment_gateway: 'stripe',
                  message: '',
                });
                setPaymentResult(null);
              }}
              className="btn-primary w-full"
            >
              Make Another Donation
            </button>
            
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="btn-secondary w-full"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render initial form
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.general && (
        <div className="p-3 bg-red-100 text-red-700 rounded-md">
          {errors.general}
        </div>
      )}
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Link to Registration (Optional)
        </label>
        <select
          name="registration_id"
          value={formData.registration_id}
          onChange={handleChange}
          className="w-full input-field"
          disabled={loading}
        >
          <option value="">No specific registration (General Donation)</option>
          {registrations.map(reg => (
            <option key={reg.id} value={reg.id}>
              {reg.campaign_name || 'Campaign'} - {new Date(reg.registration_date).toLocaleDateString()}
            </option>
          ))}
        </select>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Donation Amount *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-500">$</span>
          </div>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0.01"
            className="pl-7 input-field"
            placeholder="0.00"
            disabled={loading}
          />
        </div>
        {errors.amount && (
          <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
        )}
        
        <div className="mt-3 flex flex-wrap gap-2">
          {quickAmounts.map(amount => (
            <button
              key={amount}
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, amount: amount.toString() }))}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium"
            >
              {formatCurrency(amount, formData.currency)}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Currency
          </label>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleChange}
            className="w-full input-field"
            disabled={loading}
          >
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="INR">INR - Indian Rupee</option>
          </select>
        </div>
      </div>
      
      {/* Payment Gateway Selector */}
      <PaymentGatewaySelector
        amount={parseFloat(formData.amount || 0)}
        currency={formData.currency}
        selectedGateway={formData.payment_gateway}
        onGatewaySelect={handleGatewaySelect}
      />
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Message (Optional)
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="3"
          className="w-full input-field"
          placeholder="Add a personal message with your donation..."
          disabled={loading}
        />
      </div>
      
      <div className="bg-blue-50 p-4 rounded-md">
        <h4 className="font-medium text-blue-800 mb-2">Important Notes:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• This is a sandbox/demo payment system. No real money will be charged.</li>
          <li>• Test credit cards are provided for demonstration.</li>
          <li>• Your donation record will be saved regardless of payment outcome.</li>
          <li>• All API keys shown are fake and for demonstration only.</li>
        </ul>
      </div>
      
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => setFormData({
            registration_id: '',
            amount: '',
            currency: 'USD',
            payment_gateway: 'stripe',
            message: '',
          })}
          className="btn-secondary"
          disabled={loading}
        >
          Clear
        </button>
        <button
          type="submit"
          className="btn-success flex items-center"
          disabled={loading || !formData.amount}
        >
          {loading ? <LoadingSpinner size="small" /> : 'Continue to Payment'}
        </button>
      </div>
    </form>
  );
};

export default DonationForm;