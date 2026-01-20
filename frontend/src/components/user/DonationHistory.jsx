import React from 'react';
import { formatDate, formatCurrency, getStatusColor } from '../../utils/formatters';

const DonationHistory = ({ donations }) => {
  const getStatusIcon = (status) => {
    switch(status) {
      case 'success': return '✅';
      case 'pending': return '⏳';
      case 'failed': return '❌';
      default: return '📝';
    }
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6">Donation History</h2>
      
      {donations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No donation history found.</p>
          <p className="text-sm text-gray-400">
            Make your first donation to see it here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campaign
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment Method
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transaction ID
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {donations.map((donation) => (
                <tr key={donation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(donation.created_at)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-gray-900">
                      {formatCurrency(donation.amount, donation.currency)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {donation.campaign_name || 'General Donation'}
                    </div>
                    {donation.message && (
                      <div className="text-xs text-gray-500 truncate max-w-xs">
                        "{donation.message}"
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <span className="mr-2">
                        {donation.payment_gateway === 'stripe' && '💳'}
                        {donation.payment_gateway === 'razorpay' && '🏦'}
                      </span>
                      {donation.payment_gateway || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(donation.status)}`}>
                      <span className="mr-1">{getStatusIcon(donation.status)}</span>
                      {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                    {donation.gateway_transaction_id ? 
                      donation.gateway_transaction_id.substring(0, 12) + '...' : 
                      'Pending'
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {donations.length > 0 && (
        <div className="mt-6 p-4 bg-gray-50 rounded-md">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-medium text-gray-700">Summary</h4>
              <p className="text-sm text-gray-500">
                Total donations: {donations.length}
              </p>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-700">
                Total donated: {formatCurrency(
                  donations
                    .filter(d => d.status === 'success')
                    .reduce((sum, d) => sum + parseFloat(d.amount || 0), 0)
                )}
              </p>
              <p className="text-sm text-green-600">
                Successful: {donations.filter(d => d.status === 'success').length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationHistory;