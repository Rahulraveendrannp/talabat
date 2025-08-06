// components/RegistrationPage.tsx
import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { ScavengerAPI } from '../api';
import { validatePhoneNumber } from '../utils';

interface RegistrationPageProps {
  onBack: () => void;
  onSuccess: (phoneNumber: string) => void;
}

const RegistrationPage: React.FC<RegistrationPageProps> = ({ onBack, onSuccess }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!validatePhoneNumber(phoneNumber)) {
      setError('Please enter a valid Qatar phone number');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await ScavengerAPI.registerUser(phoneNumber);
      
      if (response.success) {
        onSuccess(phoneNumber);
      } else {
        setError(response.error || 'Failed to send OTP. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <Phone className="w-12 h-12 text-orange-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800">Register to Play</h2>
          <p className="text-gray-600 mt-2">Enter your phone number to get started</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                if (error) setError('');
              }}
              placeholder="+974 XXXX XXXX"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                error ? 'border-red-500' : 'border-gray-300'
              }`}
              disabled={isLoading}
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">{error}</p>
            )}
          </div>
          
          <button 
            onClick={handleSubmit}
            disabled={!phoneNumber || isLoading}
            className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Sending OTP...' : 'Send OTP'}
          </button>
        </div>
        
        <button 
          onClick={onBack}
          disabled={isLoading}
          className="w-full mt-4 text-gray-500 text-sm hover:text-gray-700 disabled:opacity-50"
        >
          ← Back
        </button>
      </div>
    </div>
  );
};

export default RegistrationPage;