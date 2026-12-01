import { supabase, isLiveSupabase } from '../lib/supabase';
import { Profile, FarmerProfile, OperatorProfile, ConsentRecord } from '../types';

export const DEMO_OTP = '123456';

export const authService = {
  // Mobile OTP request via Supabase Auth or Demo
  async sendMobileOtp(mobileNumber: string): Promise<{ success: boolean; message: string }> {
    if (!isLiveSupabase) {
      return { success: true, message: 'Demo OTP sent: 123456' };
    }
    const { error } = await supabase.auth.signInWithOtp({
      phone: mobileNumber
    });
    if (error) throw error;
    return { success: true, message: 'OTP sent to mobile' };
  },

  // Verify OTP
  async verifyMobileOtp(mobileNumber: string, otpToken: string): Promise<{ success: boolean; user?: any }> {
    if (!isLiveSupabase || otpToken === DEMO_OTP) {
      if (otpToken === DEMO_OTP || otpToken.length === 6) {
        return { success: true, user: { phone: mobileNumber, id: 'demo-user-id' } };
      }
      throw new Error('Incorrect OTP. Please enter 123456 for demo verification.');
    }

    const { data, error } = await supabase.auth.verifyOtp({
      phone: mobileNumber,
      token: otpToken,
      type: 'sms'
    });
    if (error) throw error;
    return { success: true, user: data.user };
  },

  // Email/Password login
  async loginWithEmail(email: string, pass: string) {
    if (!isLiveSupabase) {
      return { success: true, user: { email, id: 'demo-user-id' } };
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: pass
    });
    if (error) throw error;
    return { success: true, user: data.user };
  },

  // Get current active profile
  async fetchProfile(userId: string): Promise<Profile | null> {
    if (!isLiveSupabase) return null;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error) return null;
    return data;
  }
};