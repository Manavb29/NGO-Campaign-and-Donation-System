import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { formatDate, formatCurrency, getStatusColor } from '../../utils/formatters';
import LoadingSpinner from '../common/LoadingSpinner';

const DonationsTable = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    dateFrom: '',
    dateTo: '',
    minAmount: '',
    maxAmount: '',
  });

  useEffect(() => {
    fetchDonations();
  }, [filters]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDonations(filters);
      setDonations(response.data);
    } catch (error) {
      console.error('Error fetching donations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const updateDonationStatus = async (donationId, newStatus) => {
    if (!window.confirm(`Change status to ${newStatus}?`)) return;
    
    try {
      // API call to update status
      alert(`Status updated to ${newStatus} (mock)`);
      fetchDonations(); // Refresh data
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Donation Management</h2>

      {/* Filters */}
      <div className="bg-gray-50 p-4 rounded-lg mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="input-field"
          >
            <option value="">All Status</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
          <input
            type="date"
            name="dateFrom"
            value={filters.dateFrom}
            onChange={handleFilterChange}
            className="input-field"
            placeholder="From Date"
          />
          <input
            type="date"
            name="dateTo"
            value={filters.dateTo}
            onChange={handleFilterChange}
            className="input-field"
            placeholder="To Date"
          />
          <input
            type="number"
            name="minAmount"
            value={filters.minAmount}
            onChange={handleFilterChange}
            className="input-field"
            placeholder="Min Amount"
          />
          <input
            type="number"
            name="maxAmount"
            value={filters.maxAmount}
            onChange={handleFilterChange}
            className="input-field"
            placeholder="Max Amount"
          />
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-700">Total Donations</p>
          <p className="text-2xl font-bold">
            {formatCurrency(
              donations.reduce((sum, d) => sum + (d.status === 'success' ? parseFloat(d.amount) : 0), 0)
            )}
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-green-700">Successful</p>
          <p className="text-2xl font-bold">
            {donations.filter(d => d.status === 'success').length}
          </p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm text-yellow-700">Avg. Donation</p>
          <p className="text-2xl font-bold">
            {formatCurrency(
              donations.filter(d => d.status === 'success').length > 0
                ? donations
                    .filter(d => d.status === 'success')
                    .reduce((sum, d) => sum + parseFloat(d.amount), 0) /
                  donations.filter(d => d.status === 'success').length
                : 0
            )}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Transaction
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Gateway
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {donations.map((donation) => (
              <tr key={donation.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-mono text-gray-900">
                    {donation.gateway_transaction_id?.substring(0, 10) || 'N/A'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {donation.user?.full_name || 'Anonymous'}
                  </div>
                  <div className="text-xs text-gray-500">
                    {donation.user?.email || ''}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-bold text-gray-900">
                    {formatCurrency(donation.amount, donation.currency)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={donation.status}
                    onChange={(e) => updateDonationStatus(donation.id, e.target.value)}
                    className={`text-sm rounded px-2 py-1 ${getStatusColor(donation.status)}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="success">Success</option>
                    <option value="failed">Failed</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(donation.created_at)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {donation.payment_gateway}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => alert(JSON.stringify(donation.metadata, null, 2))}
                    className="text-blue-600 hover:text-blue-900 mr-3"
                  >
                    Details
                  </button>
                  <button className="text-red-600 hover:text-red-900">
                    Refund
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* No Data */}
      {donations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No donations found with current filters.</p>
          <button
            onClick={() => setFilters({ status: '', dateFrom: '', dateTo: '', minAmount: '', maxAmount: '' })}
            className="mt-2 text-blue-600 hover:text-blue-800"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default DonationsTable;