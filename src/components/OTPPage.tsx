// components/OTPPage.tsx
import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { ScavengerAPI } from '../api';
import type { GameSession } from '../types';
import { validateOTP } from '../utils';

interface OTPPageProps {
  phoneNumber: string;
  onBack: () => void;
  onSuccess: (session: GameSession) => void;
}

const OTPPage: React.FC<OTPPageProps> = ({ phoneNumber, onBack, onSuccess }) => {
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerifyOTP = async () => {
    if (!validateOTP(otpCode)) {
      setError('Please enter a valid 6-digit code');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await ScavengerAPI.verifyOTP(phoneNumber, otpCode);
      
      if (response.success && response.session) {
        onSuccess(response.session);
      } else {
        setError(response.error || 'Invalid OTP. Please try again.');
      }
    } catch  {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtpCode(value);
    if (error) setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Verify OTP</h2>
          <p className="text-gray-600 mt-2">Enter the code sent to {phoneNumber}</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              OTP Code
            </label>
            <input
              type="text"
              value={otpCode}
              onChange={handleOtpChange}
              placeholder="Enter 6-digit code"
              maxLength={6}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-center text-lg ${
                error ? 'border-red-500' : 'border-gray-300'
              }`}
              disabled={isLoading}
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">{error}</p>
            )}
          </div>
          
          <button 
            onClick={handleVerifyOTP}
            disabled={otpCode.length !== 6 || isLoading}
            className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Verifying...' : 'Start Game'}
          </button>
        </div>
        
        <button 
          onClick={onBack}
          disabled={isLoading}
          className="w-full mt-4 text-gray-500 text-sm hover:text-gray-700 disabled:opacity-50"
        >
          ← Change Phone Number
        </button>
      </div>
    </div>
  );
};

export default OTPPage;