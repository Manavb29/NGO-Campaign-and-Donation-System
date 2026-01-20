import React, { useState } from 'react';
import { registrationAPI } from '../../services/api';
import { CAMPAIGNS } from '../../utils/constants';
import LoadingSpinner from '../common/LoadingSpinner';

const RegistrationForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    campaign_id: '',
    additional_info: '',
    agree_to_terms: false,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.campaign_id) {
      newErrors.campaign_id = 'Please select a campaign';
    }
    if (!formData.agree_to_terms) {
      newErrors.agree_to_terms = 'You must agree to the terms';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await registrationAPI.create({
        campaign_id: formData.campaign_id,
        registration_data: {
          campaign: formData.campaign_id,
          additional_info: formData.additional_info,
          registration_date: new Date().toISOString(),
        }
      });
      
      onSuccess(response.data);
      setFormData({
        campaign_id: '',
        additional_info: '',
        agree_to_terms: false,
      });
      setErrors({});
      alert('Registration successful!');
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ general: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.general && (
        <div className="p-3 bg-red-100 text-red-700 rounded-md">
          {errors.general}
        </div>
      )}
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Campaign *
        </label>
        <select
          name="campaign_id"
          value={formData.campaign_id}
          onChange={handleChange}
          className="w-full input-field"
          disabled={loading}
        >
          <option value="">Choose a campaign...</option>
          {CAMPAIGNS.map(campaign => (
            <option key={campaign.id} value={campaign.id}>
              {campaign.name}
            </option>
          ))}
        </select>
        {errors.campaign_id && (
          <p className="mt-1 text-sm text-red-600">{errors.campaign_id}</p>
        )}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additional Information (Optional)
        </label>
        <textarea
          name="additional_info"
          value={formData.additional_info}
          onChange={handleChange}
          rows="4"
          className="w-full input-field"
          placeholder="Any additional information or comments..."
          disabled={loading}
        />
      </div>
      
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            type="checkbox"
            name="agree_to_terms"
            checked={formData.agree_to_terms}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            disabled={loading}
          />
        </div>
        <div className="ml-3 text-sm">
          <label className="font-medium text-gray-700">
            I agree to the terms and conditions
          </label>
          <p className="text-gray-500">
            By registering, you agree to share your information with the NGO for campaign purposes.
          </p>
          {errors.agree_to_terms && (
            <p className="mt-1 text-red-600">{errors.agree_to_terms}</p>
          )}
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => setFormData({
            campaign_id: '',
            additional_info: '',
            agree_to_terms: false,
          })}
          className="btn-secondary"
          disabled={loading}
        >
          Clear
        </button>
        <button
          type="submit"
          className="btn-primary flex items-center"
          disabled={loading}
        >
          {loading ? <LoadingSpinner size="small" /> : 'Register'}
        </button>
      </div>
    </form>
  );
};

export default RegistrationForm;