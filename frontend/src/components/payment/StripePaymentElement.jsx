import React, { useState } from 'react';
import {
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { TEST_CARDS } from '../../config/paymentGateways';
import LoadingSpinner from '../common/LoadingSpinner';

const StripePaymentElement = ({ amount, currency, onSuccess, onCancel }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock payment confirmation
      const mockResult = {
        paymentIntent: {
          id: `pi_${Date.now()}`,
          status: 'succeeded',
          amount: amount * 100,
          currency: currency.toLowerCase(),
          created: Date.now(),
          payment_method: selectedCard?.type || 'card'
        },
        error: null
      };

      if (mockResult.error) {
        setError(mockResult.error.message);
      } else {
        onSuccess({
          id: mockResult.paymentIntent.id,
          status: mockResult.paymentIntent.status,
          amount: amount,
          currency: currency,
          gateway: 'stripe',
          metadata: mockResult.paymentIntent
        });
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTestCardSelect = (card) => {
    setSelectedCard(card);
    
    // Auto-fill card details (simulated)
    const cardElement = elements?.getElement(CardElement);
    if (cardElement) {
      // In real implementation, you would update card element
      console.log(`Selected test card: ${card.description}`);
    }
  };

  return (
    <div className="payment-container">
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <h4 className="font-bold text-yellow-800 mb-2">💳 Stripe Test Mode</h4>
        <p className="text-sm text-yellow-700 mb-3">
          This is a sandbox environment. No real payments will be processed.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(TEST_CARDS).map(([key, card]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleTestCardSelect(card)}
              className={`text-left p-3 rounded border ${
                selectedCard?.number === card.number 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white border rounded flex items-center justify-center mr-3">
                  {card.type === 'visa' && '💳'}
                  {card.type === 'mastercard' && '💳'}
                  {card.type === 'amex' && '💳'}
                </div>
                <div>
                  <div className="font-medium">{card.description}</div>
                  <div className="text-xs text-gray-500 font-mono">{card.number}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Payment Method Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Payment Method
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['card', 'netbanking', 'upi', 'wallet'].map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setPaymentMethod(method)}
                className={`py-3 px-4 rounded border text-center ${
                  paymentMethod === method
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="text-lg mb-1">
                  {method === 'card' && '💳'}
                  {method === 'netbanking' && '🏦'}
                  {method === 'upi' && '📱'}
                  {method === 'wallet' && '👛'}
                </div>
                <div className="text-sm font-medium capitalize">{method}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Card Element (Simulated) */}
        {paymentMethod === 'card' && (
          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Details
              </label>
              <div className="space-y-3">
                <div className="bg-white border rounded px-3 py-3">
                  <div className="font-mono text-gray-700">
                    {selectedCard ? selectedCard.number : '4242 4242 4242 4242'}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Card Number</div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border rounded px-3 py-3">
                    <div className="font-mono text-gray-700">
                      {selectedCard ? selectedCard.expiry : '12/34'}
                    </div>
                    <div className="text-xs text-gray-500">Expiry</div>
                  </div>
                  <div className="bg-white border rounded px-3 py-3">
                    <div className="font-mono text-gray-700">
                      {selectedCard ? selectedCard.cvc : '123'}
                    </div>
                    <div className="text-xs text-gray-500">CVC</div>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-xs text-gray-500">
              💡 Click on a test card above to auto-fill details
            </p>
          </div>
        )}

        {/* Payment Summary */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-bold text-gray-700 mb-3">Payment Summary</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-bold">${amount.toFixed(2)} {currency}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Payment Gateway:</span>
              <span className="font-medium">Stripe (Test Mode)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Processing Fee:</span>
              <span className="text-green-600">$0.00</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between font-bold">
                <span>Total:</span>
                <span>${amount.toFixed(2)} {currency}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!stripe || loading}
            className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center"
          >
            {loading ? (
              <>
                <LoadingSpinner size="small" />
                <span className="ml-2">Processing...</span>
              </>
            ) : (
              `Pay $${amount.toFixed(2)}`
            )}
          </button>
        </div>

        {/* Security Note */}
        <div className="text-center pt-4 border-t">
          <p className="text-xs text-gray-500">
            🔒 This is a secure sandbox payment. Your data is protected and no real money will be charged.
          </p>
        </div>
      </form>
    </div>
  );
};

export default StripePaymentElement;