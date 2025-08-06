// api.ts
import type{ ApiResponse, GameSession, ClueItem, OTPVerificationResponse, QRScanResponse, LeaderboardEntry } from './types';

const API_BASE_URL =  'http://localhost:3001/api';

// Mock data generator
const generateMockRoute = (): ClueItem[] => {
  return [
    { id: 1, location: 'Electronics Store', clue: 'Where gadgets gleam and screens light up, find me near the smartphone setup.' },
    { id: 2, location: 'Fashion Outlet', clue: 'Threads and trends in every hue, behind the mannequin dressed in blue.' },
    { id: 3, location: 'Food Court', clue: 'Where aromas dance and hunger fades, look beside the lemonade cascades.' },
    { id: 4, location: 'Bookstore', clue: 'Knowledge lives on every page, find me in the children\'s age.' },
    { id: 5, location: 'Toy Store', clue: 'Where joy is stacked on every shelf, and plushies know no tricks.' }
  ];
};

export class ScavengerAPI {
  private static async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('API request failed:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error occurred' 
      };
    }
  }

  // Register user and send OTP
  static async registerUser(phoneNumber: string): Promise<ApiResponse<{ otpSent: boolean }>> {
    // For demo purposes, using mock implementation
    // In production, replace with actual API call
    console.log('Sending OTP to:', phoneNumber);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      data: { otpSent: true }
    };

    // Production implementation would be:
    /*
    return this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ phoneNumber }),
    });
    */
  }

  // Verify OTP and start game session
  static async verifyOTP(phoneNumber: string, otpCode: string): Promise<OTPVerificationResponse> {
    console.log('Verifying OTP:', otpCode, 'for phone:', phoneNumber);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock successful verification
    const session: GameSession = {
      userId: phoneNumber,
      startTime: Date.now(),
      route: generateMockRoute(),
      qrsScanned: 0
    };

    return {
      success: true,
      session
    };

    // Production implementation would be:
    /*
    const response = await this.makeRequest<GameSession>('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phoneNumber, otpCode }),
    });
    
    return {
      success: response.success,
      session: response.data,
      error: response.error
    };
    */
  }

  // Validate QR code scan
  static async validateQRScan(
    sessionId: string, 
    qrData: string, 
    currentProgress: number
  ): Promise<QRScanResponse> {
    console.log('Validating QR scan:', qrData, 'for session:', sessionId);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock validation logic
    const isValid = true; // In real app, validate against backend
    const gameComplete = currentProgress >= 4; // 5 total QRs (0-4 index)
    
    let nextClue = '';
    if (!gameComplete) {
      const mockRoute = generateMockRoute();
      nextClue = mockRoute[currentProgress + 1]?.clue || '';
    }

    return {
      success: true,
      isValid,
      gameComplete,
      nextClue
    };

    // Production implementation would be:
    /*
    return this.makeRequest<QRScanResponse>('/game/validate-qr', {
      method: 'POST',
      body: JSON.stringify({ sessionId, qrData, currentProgress }),
    });
    */
  }

  // Submit game completion
  static async submitGameCompletion(
    phoneNumber: string,
  ): Promise<ApiResponse<{ saved: boolean }>> {
    console.log('Submitting game completion for:', phoneNumber);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      success: true,
      data: { saved: true }
    };

    // Production implementation would be:
    /*
    return this.makeRequest('/game/complete', {
      method: 'POST',
      body: JSON.stringify({ phoneNumber, timeElapsed, tier }),
    });
    */
  }

  // Get leaderboard
  static async getLeaderboard(): Promise<ApiResponse<LeaderboardEntry[]>> {
    console.log('Fetching leaderboard');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // Mock leaderboard data
    const mockLeaderboard: LeaderboardEntry[] = [
      { phone: '+97412345678', time: 892, tier: 'Gold', completedAt: new Date().toISOString() },
      { phone: '+97487654321', time: 1205, tier: 'Gold', completedAt: new Date().toISOString() },
      { phone: '+97455544433', time: 1456, tier: 'Silver', completedAt: new Date().toISOString() },
    ];

    return {
      success: true,
      data: mockLeaderboard
    };

    // Production implementation would be:
    /*
    return this.makeRequest<LeaderboardEntry[]>('/game/leaderboard', {
      method: 'GET',
    });
    */
  }
}