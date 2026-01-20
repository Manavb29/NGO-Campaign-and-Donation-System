import React, { useState } from 'react';
import { PAYMENT_GATEWAYS } from '../../config/paymentGateways';
import { formatCurrency } from '../../utils/formatters';

const PaymentGatewaySelector = ({ 
  amount, 
  currency, 
  onGatewaySelect,
  selectedGateway 
}) => {
  const [expandedGateway, setExpandedGateway] = useState(null);

  const availableGateways = Object.entries(PAYMENT_GATEWAYS)
    .filter(([_, config]) => config.supportedCurrencies.includes(currency))
    .map(([id, config]) => ({ id, ...config }));

  const handleGatewaySelect = (gatewayId) => {
    onGatewaySelect(gatewayId);
    setExpandedGateway(gatewayId === expandedGateway ? null : gatewayId);
  };

  const getGatewayIcon = (gatewayId) => {
    switch (gatewayId) {
      case 'stripe': return '💳';
      case 'razorpay': return '🇮🇳';
      case 'paypal': return '🔵';
      default: return '💰';
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900">Select Payment Method</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {availableGateways.map((gateway) => (
          <div key={gateway.id} className="relative">
            <button
              type="button"
              onClick={() => handleGatewaySelect(gateway.id)}
              className={`w-full p-4 border rounded-lg text-left transition-all ${
                selectedGateway === gateway.id
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                  : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{getGatewayIcon(gateway.id)}</span>
                  <div>
                    <h4 className="font-medium text-gray-900">{gateway.name}</h4>
                    <p className="text-xs text-gray-500">
                      {gateway.testMode ? 'Sandbox Mode' : 'Live Mode'}
                    </p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border ${
                  selectedGateway === gateway.id 
                    ? 'bg-blue-500 border-blue-500' 
                    : 'border-gray-300'
                }`}>
                  {selectedGateway === gateway.id && (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="text-sm text-gray-600">
                <p className="mb-1">Supports: {gateway.supportedCurrencies.join(', ')}</p>
                <p className="text-xs text-gray-500">{gateway.description}</p>
              </div>
            </button>

            {/* Expanded Details */}
            {expandedGateway === gateway.id && (
              <div className="mt-2 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h5 className="font-medium text-gray-900 mb-2">Test Instructions:</h5>
                <p className="text-sm text-gray-600 whitespace-pre-line mb-3">
                  {gateway.instructions}
                </p>
                
                <div className="text-xs text-gray-500 bg-white p-3 rounded border">
                  <strong>API Key (Fake):</strong> {gateway.publishableKey || gateway.keyId || gateway.clientId}
                  <br />
                  <strong>Mode:</strong> {gateway.testMode ? 'Test/Sandbox' : 'Live'}
                  <br />
                  <strong>Amount:</strong> {formatCurrency(amount, currency)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sandbox Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h4 className="text-sm font-medium text-yellow-800">Sandbox Environment</h4>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                This payment gateway is in test mode. No real transactions will occur.
                All API keys shown are fake and for demonstration purposes only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentGatewaySelector;