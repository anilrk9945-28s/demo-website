import type { Guardian } from '../types';
import { storageService } from './storageService';

/**
 * AuthService Interface & Mock Implementation
 * 
 * PRODUCTION PLUG-IN GUIDE:
 * To integrate with real auth, replace this mock with:
 * 1. Twilio Verify API (send SMS OTP and verify code)
 * 2. Firebase Phone Authentication (RecaptchaVerifier + signInWithPhoneNumber)
 * 3. AWS Cognito / Supabase Auth Phone Provider
 */
export interface IAuthService {
  requestOtp(phoneNumber: string): Promise<{ success: boolean; demoCode: string; message: string }>;
  verifyOtp(phoneNumber: string, otpCode: string): Promise<{ success: boolean; guardian?: Guardian; error?: string }>;
  registerGuardian(guardianData: Partial<Guardian>): Promise<{ success: boolean; guardian: Guardian }>;
  logout(): Promise<void>;
  getCurrentUser(): Guardian | null;
}

class MockAuthService implements IAuthService {
  private activeDemoCode: string = '482910';

  async requestOtp(phoneNumber: string): Promise<{ success: boolean; demoCode: string; message: string }> {
    // Simulate short network delay
    await new Promise((res) => setTimeout(res, 500));
    
    // In production: call Twilio/Firebase SMS dispatch
    this.activeDemoCode = Math.floor(100000 + Math.random() * 900000).toString();
    return {
      success: true,
      demoCode: this.activeDemoCode,
      message: `Simulated OTP sent to ${phoneNumber}. Demo code: ${this.activeDemoCode}`,
    };
  }

  async verifyOtp(phoneNumber: string, otpCode: string): Promise<{ success: boolean; guardian?: Guardian; error?: string }> {
    await new Promise((res) => setTimeout(res, 600));

    // Accept either generated code or backup standard demo code "482910"
    if (otpCode === this.activeDemoCode || otpCode === '482910') {
      const currentGuardian = storageService.getGuardian();
      const updatedGuardian: Guardian = {
        ...currentGuardian,
        phone: phoneNumber || currentGuardian.phone,
        isLoggedIn: true,
      };
      storageService.saveGuardian(updatedGuardian);
      return { success: true, guardian: updatedGuardian };
    }

    return { success: false, error: 'Invalid verification code. Please try again or use the demo code.' };
  }

  async registerGuardian(guardianData: Partial<Guardian>): Promise<{ success: boolean; guardian: Guardian }> {
    await new Promise((res) => setTimeout(res, 500));

    const newGuardian: Guardian = {
      id: `g-${Date.now()}`,
      name: guardianData.name || 'Priya Sharma',
      phone: guardianData.phone || '+91 98765 43210',
      email: guardianData.email,
      relationship: guardianData.relationship || 'Daughter',
      isLoggedIn: true,
      consentGranted: guardianData.consentGranted ?? true,
      avatarUrl: guardianData.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    };

    storageService.saveGuardian(newGuardian);
    return { success: true, guardian: newGuardian };
  }

  async logout(): Promise<void> {
    const guardian = storageService.getGuardian();
    storageService.saveGuardian({ ...guardian, isLoggedIn: false });
  }

  getCurrentUser(): Guardian | null {
    const guardian = storageService.getGuardian();
    return guardian.isLoggedIn ? guardian : null;
  }
}

export const authService = new MockAuthService();
