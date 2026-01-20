import React, { useState, useEffect } from 'react';
import { registrationAPI, donationAPI } from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';
import RegistrationForm from './RegistrationForm';
import DonationForm from './DonationForm';
import DonationHistory from './DonationHistory';
import { formatDate, formatCurrency, getStatusColor } from '../../utils/formatters';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [registrations, setRegistrations] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRegistrations: 0,
    totalDonations: 0,
    successfulDonations: 0,
    totalDonated: 0,
  });
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  // Dummy realistic data
  const dummyRegistrations = [
    {
      id: 'reg_001',
      campaign_name: 'Education for All Children',
      campaign_id: 'education',
      registration_date: '2024-02-15T10:30:00Z',
      registration_data: {
        campaign: 'education',
        agree_to_terms: true,
        additional_info: 'Interested in volunteering for teaching'
      },
    },
    {
      id: 'reg_002',
      campaign_name: 'Rural Healthcare Initiative',
      campaign_id: 'healthcare',
      registration_date: '2024-01-22T14:20:00Z',
      registration_data: {
        campaign: 'healthcare',
        agree_to_terms: true,
        additional_info: 'Would like to donate medical supplies'
      },
    },
    {
      id: 'reg_003',
      campaign_name: 'Environmental Protection',
      campaign_id: 'environment',
      registration_date: '2024-03-05T09:15:00Z',
      registration_data: {
        campaign: 'environment',
        agree_to_terms: true,
        additional_info: 'Passionate about tree plantation drives'
      },
    },
  ];

  const dummyDonations = [
    {
      id: 'don_001',
      amount: 150,
      currency: 'USD',
      status: 'success',
      campaign_name: 'Education for All Children',
      payment_gateway: 'stripe',
      gateway_transaction_id: 'txn_789456123',
      created_at: '2024-03-10T11:25:00Z',
      message: 'Happy to support education! Keep up the great work.',
    },
    {
      id: 'don_002',
      amount: 75,
      currency: 'USD',
      status: 'success',
      campaign_name: 'Rural Healthcare Initiative',
      payment_gateway: 'paypal',
      gateway_transaction_id: 'PAYID-987654321',
      created_at: '2024-02-28T16:45:00Z',
      message: 'For medical supplies procurement',
    },
    {
      id: 'don_003',
      amount: 200,
      currency: 'USD',
      status: 'success',
      campaign_name: 'Environmental Protection',
      payment_gateway: 'stripe',
      gateway_transaction_id: 'txn_321654987',
      created_at: '2024-01-15T09:30:00Z',
      message: 'Tree plantation initiative',
    },
    {
      id: 'don_004',
      amount: 50,
      currency: 'USD',
      status: 'failed',
      campaign_name: 'Poverty Alleviation Program',
      payment_gateway: 'razorpay',
      gateway_transaction_id: 'rzp_456123789',
      created_at: '2024-02-05T14:20:00Z',
      message: '',
    },
    {
      id: 'don_005',
      amount: 100,
      currency: 'USD',
      status: 'pending',
      campaign_name: "Women's Empowerment",
      payment_gateway: 'stripe',
      gateway_transaction_id: 'txn_654987321',
      created_at: '2024-03-18T10:15:00Z',
      message: 'Supporting skill development',
    },
  ];

  useEffect(() => {
    // Simulate API call delay
    setTimeout(() => {
      setRegistrations(dummyRegistrations);
      setDonations(dummyDonations);
      
      const successfulDonations = dummyDonations.filter(d => d.status === 'success');
      const totalDonated = successfulDonations.reduce((sum, donation) => sum + donation.amount, 0);
      
      setStats({
        totalRegistrations: dummyRegistrations.length,
        totalDonations: dummyDonations.length,
        successfulDonations: successfulDonations.length,
        totalDonated: totalDonated,
      });
      
      setLoading(false);
    }, 800);
  }, []);

  const handleRegistrationSuccess = (newRegistration) => {
    const updatedRegistrations = [newRegistration, ...registrations];
    setRegistrations(updatedRegistrations);
    
    setStats((prev) => ({
      ...prev,
      totalRegistrations: prev.totalRegistrations + 1,
    }));
    
    // Show success popup
    setPopupMessage(`Successfully registered for "${newRegistration.campaign_name}" campaign!`);
    setShowSuccessPopup(true);
    
    // Auto-hide popup after 5 seconds
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 5000);
    
    setActiveTab('registrations');
  };

  const handleDonationSuccess = (newDonation) => {
    const updatedDonations = [newDonation, ...donations];
    setDonations(updatedDonations);
    
    const isSuccessful = newDonation.status === 'success';
    const donationAmount = parseFloat(newDonation.amount || 0);
    
    setStats((prev) => ({
      ...prev,
      totalDonations: prev.totalDonations + 1,
      successfulDonations: prev.successfulDonations + (isSuccessful ? 1 : 0),
      totalDonated: isSuccessful ? prev.totalDonated + donationAmount : prev.totalDonated,
    }));
    
    // Show success popup for donations too
    if (isSuccessful) {
      setPopupMessage(`Thank you! Your donation of ${formatCurrency(newDonation.amount, newDonation.currency)} was successful!`);
      setShowSuccessPopup(true);
      
      setTimeout(() => {
        setShowSuccessPopup(false);
      }, 5000);
    }
    
    setActiveTab('donations');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  // Recent activity from donations
  const recentActivity = donations.slice(0, 3).map(donation => ({
    type: 'donation',
    amount: donation.amount,
    currency: donation.currency,
    status: donation.status,
    campaign: donation.campaign_name,
    date: donation.created_at,
    message: donation.message,
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed top-20 right-4 z-50 animate-slide-up">
          <div className="bg-green-50 border border-green-200 rounded-lg shadow-lg p-4 max-w-sm">
            <div className="flex">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-green-600">✓</span>
                </div>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">Success!</h3>
                <div className="mt-1 text-sm text-green-700">
                  {popupMessage}
                </div>
              </div>
              <button
                onClick={() => setShowSuccessPopup(false)}
                className="ml-auto pl-3"
              >
                <span className="text-gray-400 hover:text-gray-600">×</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
      <p className="text-gray-600 mb-8">Here's your impact dashboard</p>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card text-center hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-blue-600">📋</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Total Registrations</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalRegistrations}</p>
          <p className="text-sm text-gray-500 mt-2">Across all campaigns</p>
        </div>
        
        <div className="card text-center hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-green-600">💰</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Total Donations</h3>
          <p className="text-3xl font-bold text-green-600">{stats.totalDonations}</p>
          <p className="text-sm text-gray-500 mt-2">All payment attempts</p>
        </div>
        
        <div className="card text-center hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-emerald-600">✅</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Successful Donations</h3>
          <p className="text-3xl font-bold text-emerald-600">{stats.successfulDonations}</p>
          <p className="text-sm text-gray-500 mt-2">{((stats.successfulDonations/stats.totalDonations)*100 || 0).toFixed(0)}% success rate</p>
        </div>
        
        <div className="card text-center hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-purple-600">💵</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Total Donated</h3>
          <p className="text-3xl font-bold text-purple-600">
            {formatCurrency(stats.totalDonated)}
          </p>
          <p className="text-sm text-gray-500 mt-2">Creating real impact</p>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="flex flex-wrap space-x-2 md:space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-1 border-b-2 font-medium ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`py-3 px-1 border-b-2 font-medium ${
              activeTab === 'register'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            New Registration
          </button>
          <button
            onClick={() => setActiveTab('donate')}
            className={`py-3 px-1 border-b-2 font-medium ${
              activeTab === 'donate'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Make Donation
          </button>
          <button
            onClick={() => setActiveTab('registrations')}
            className={`py-3 px-1 border-b-2 font-medium ${
              activeTab === 'registrations'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            My Registrations ({registrations.length})
          </button>
          <button
            onClick={() => setActiveTab('donations')}
            className={`py-3 px-1 border-b-2 font-medium ${
              activeTab === 'donations'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Donation History ({donations.length})
          </button>
        </nav>
      </div>
      
      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        activity.status === 'success' ? 'bg-green-100 text-green-600' :
                        activity.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {activity.status === 'success' ? '✓' : activity.status === 'pending' ? '⏳' : '✗'}
                      </div>
                      <div>
                        <p className="font-medium">
                          {activity.type === 'donation' ? 'Donation' : 'Registration'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {activity.campaign}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">
                        {activity.type === 'donation' ? formatCurrency(activity.amount, activity.currency) : ''}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDate(activity.date)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveTab('register')}
                    className="w-full p-4 text-left rounded-lg border-2 border-dashed border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4 group-hover:bg-blue-200">
                        <span className="text-blue-600">+</span>
                      </div>
                      <div>
                        <p className="font-medium">Register for a New Campaign</p>
                        <p className="text-sm text-gray-500">Support a cause you care about</p>
                      </div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('donate')}
                    className="w-full p-4 text-left rounded-lg border-2 border-dashed border-green-200 hover:border-green-300 hover:bg-green-50 transition-colors group"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4 group-hover:bg-green-200">
                        <span className="text-green-600">💝</span>
                      </div>
                      <div>
                        <p className="font-medium">Make a Donation</p>
                        <p className="text-sm text-gray-500">Support any campaign financially</p>
                      </div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('registrations')}
                    className="w-full p-4 text-left rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                        <span className="text-gray-600">📋</span>
                      </div>
                      <div>
                        <p className="font-medium">View All Registrations</p>
                        <p className="text-sm text-gray-500">See all campaigns you've registered for</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-bold mb-4">Recent Registrations</h3>
                <div className="space-y-4">
                  {registrations.slice(0, 2).map((reg) => (
                    <div key={reg.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{reg.campaign_name}</p>
                          <p className="text-sm text-gray-500 mt-1">
                            Registered on {formatDate(reg.registration_date)}
                          </p>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">
                          Active
                        </span>
                      </div>
                      {reg.registration_data.additional_info && (
                        <p className="text-sm text-gray-600 mt-3 italic">
                          "{reg.registration_data.additional_info}"
                        </p>
                      )}
                    </div>
                  ))}
                  
                  {registrations.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p>No registrations yet</p>
                      <button
                        onClick={() => setActiveTab('register')}
                        className="mt-2 text-blue-600 hover:text-blue-800"
                      >
                        Register for your first campaign
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'register' && (
          <div className="max-w-2xl mx-auto">
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Register for a Campaign</h2>
              <RegistrationForm onSuccess={handleRegistrationSuccess} />
            </div>
          </div>
        )}
        
        {activeTab === 'donate' && (
          <div className="max-w-2xl mx-auto">
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Make a Donation</h2>
              <DonationForm 
                registrations={registrations}
                onSuccess={handleDonationSuccess}
              />
            </div>
          </div>
        )}
        
        {activeTab === 'registrations' && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">My Registrations</h2>
            {registrations.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📋</span>
                </div>
                <p className="text-gray-500 mb-4">No registrations found.</p>
                <button
                  onClick={() => setActiveTab('register')}
                  className="btn-primary"
                >
                  Register for a Campaign
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Campaign
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Registration Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {registrations.map((registration) => (
                      <tr key={registration.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">
                            {registration.campaign_name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {registration.registration_data.additional_info || 'No additional info'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(registration.registration_date)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Registered
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => {
                              setActiveTab('donate');
                              // In a real app, you would pass the registration ID
                            }}
                            className="text-blue-600 hover:text-blue-900 mr-4"
                          >
                            Donate
                          </button>
                          <button
                            onClick={() => {
                              alert(`Registration Details:\n\nCampaign: ${registration.campaign_name}\nDate: ${formatDate(registration.registration_date)}\nAdditional Info: ${registration.registration_data.additional_info || 'None'}`);
                            }}
                            className="text-gray-600 hover:text-gray-900"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'donations' && (
          <DonationHistory donations={donations} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;