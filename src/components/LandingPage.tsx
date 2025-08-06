// components/LandingPage.tsx
import React from 'react';
import { QrCode, Trophy, MapPin, Timer } from 'lucide-react';

interface LandingPageProps {
  onStartHunt: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartHunt }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <div className="bg-orange-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
            <QrCode className="w-10 h-10 text-orange-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Talabat Scavenger Hunt</h1>
          <p className="text-gray-600">Back to Something Fun!</p>
        </div>
        
        <div className="space-y-4 mb-8">
          <div className="flex items-center text-left">
            <Timer className="w-5 h-5 text-orange-500 mr-3" />
            <span className="text-sm text-gray-700">30 minutes to complete</span>
          </div>
          <div className="flex items-center text-left">
            <MapPin className="w-5 h-5 text-orange-500 mr-3" />
            <span className="text-sm text-gray-700">Find 5 hidden checkpoints</span>
          </div>
          <div className="flex items-center text-left">
            <Trophy className="w-5 h-5 text-orange-500 mr-3" />
            <span className="text-sm text-gray-700">Win amazing rewards!</span>
          </div>
        </div>
        
        <button 
          onClick={onStartHunt}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
        >
          Start Hunt
        </button>
      </div>
    </div>
  );
};

export default LandingPage;