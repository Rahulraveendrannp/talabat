// App.tsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import type {  GameSession } from './types';

// Import all page components
import LandingPage from './components/LandingPage';
import RegistrationPage from './components/RegistrationPage';
import OTPPage from './components/OTPPage';
import GamePage from './components/GamePage';
import CompletionPage from './components/CompletionPage';
import LeaderboardPage from './components/LeadrboardPage';

// Context to share state across components
const AppContext = React.createContext<{
  phoneNumber: string;
  setPhoneNumber: (phone: string) => void;
  gameSession: GameSession | null;
  setGameSession: (session: GameSession | null) => void;
  gameCompletionData: { timeElapsed: number; scannedQRs: string[] } | null;
  setGameCompletionData: (data: { timeElapsed: number; scannedQRs: string[] } | null) => void;
}>({
  phoneNumber: '',
  setPhoneNumber: () => {},
  gameSession: null,
  setGameSession: () => {},
  gameCompletionData: null,
  setGameCompletionData: () => {},
});

// Wrapper components for each route
const LandingPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  
  const handleStartHunt = () => {
    navigate('/register');
  };

  return <LandingPage onStartHunt={handleStartHunt} />;
};

const RegistrationPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { setPhoneNumber } = React.useContext(AppContext);

  const handleSuccess = (phone: string) => {
    setPhoneNumber(phone);
    navigate('/verify-otp');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <RegistrationPage 
      onSuccess={handleSuccess}
      onBack={handleBack}
    />
  );
};

const OTPPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { phoneNumber, setGameSession } = React.useContext(AppContext);

  // Redirect if no phone number
  if (!phoneNumber) {
    return <Navigate to="/register" replace />;
  }

  const handleOTPSuccess = (session: GameSession) => {
    setGameSession(session);
    navigate('/game');
  };

  const handleBack = () => {
    navigate('/register');
  };

  return (
    <OTPPage 
      phoneNumber={phoneNumber}
      onSuccess={handleOTPSuccess}
      onBack={handleBack}
    />
  );
};

const GamePageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { gameSession, setGameCompletionData } = React.useContext(AppContext);

  // Redirect if no game session
  if (!gameSession) {
    return <Navigate to="/" replace />;
  }

  const handleGameComplete = (timeElapsed: number, scannedQRs: string[]) => {
    setGameCompletionData({ timeElapsed, scannedQRs });
    navigate('/complete');
  };

  return (
    <GamePage 
      session={gameSession}
      onGameComplete={handleGameComplete}
    />
  );
};

const CompletionPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { phoneNumber, gameCompletionData } = React.useContext(AppContext);

  // Redirect if no completion data
  if (!gameCompletionData) {
    return <Navigate to="/" replace />;
  }

  const handleViewLeaderboard = () => {
    navigate('/leaderboard');
  };

  return (
    <CompletionPage 
      phoneNumber={phoneNumber}
      timeElapsed={gameCompletionData.timeElapsed}
      scannedQRs={gameCompletionData.scannedQRs}
      onViewLeaderboard={handleViewLeaderboard}
    />
  );
};

const LeaderboardPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { phoneNumber, setPhoneNumber, setGameSession, setGameCompletionData } = React.useContext(AppContext);

  const handlePlayAgain = () => {
    // Reset all state
    setPhoneNumber('');
    setGameSession(null);
    setGameCompletionData(null);
    navigate('/');
  };

  return (
    <LeaderboardPage 
      currentUserPhone={phoneNumber}
      onPlayAgain={handlePlayAgain}
    />
  );
};

// Main App Component
const AppContent: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPageWrapper />} />
      <Route path="/register" element={<RegistrationPageWrapper />} />
      <Route path="/verify-otp" element={<OTPPageWrapper />} />
      <Route path="/game" element={<GamePageWrapper />} />
      <Route path="/complete" element={<CompletionPageWrapper />} />
      <Route path="/leaderboard" element={<LeaderboardPageWrapper />} />
      {/* Catch all route - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gameSession, setGameSession] = useState<GameSession | null>(null);
  const [gameCompletionData, setGameCompletionData] = useState<{
    timeElapsed: number;
    scannedQRs: string[];
  } | null>(null);

  return (
    <AppContext.Provider value={{
      phoneNumber,
      setPhoneNumber,
      gameSession,
      setGameSession,
      gameCompletionData,
      setGameCompletionData,
    }}>
      <Router>
        <AppContent />
      </Router>
    </AppContext.Provider>
  );
};

export default App;