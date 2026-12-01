import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Profile,
  FarmerProfile,
  OperatorProfile,
  ProfileRole,
  ConsentRecord,
  FarmerVerificationStatus,
  OperatorVerificationStatus
} from '../types';
import { authService, DEMO_OTP } from '../services/authService';

export const SUNITA_DEVI_PROFILE: FarmerProfile = {
  id: '11111111-1111-1111-1111-111111111111',
  profile_id: '11111111-1111-1111-1111-111111111111',
  role: 'farmer',
  full_name: 'Sunita Devi (सुनीता देवी)',
  name: 'Sunita Devi',
  mobile_number: '+91 98765 43210',
  phone: '+91 98765 43210',
  email: 'sunita.farmer@fasalraksha.in',
  preferred_language: 'hi',
  preferredLanguage: 'hi',
  account_status: 'active',
  mobile_verified: true,
  village: 'Rampur',
  district: 'Samastipur',
  state: 'Bihar',
  farm_size: 2.5,
  farm_size_unit: 'Acre',
  soil_type: 'Alluvial',
  primary_crop: 'Tomato',
  fpo_name: 'Samastipur Kisan Samriddhi FPO',
  alternate_contact: '+91 98765 43211',
  verification_status: 'mobile_verified',
  consent_version: 'v1.0',
  consent_given_at: new Date().toISOString(),
  created_at: new Date().toISOString()
};

export const RAMESH_PATEL_PROFILE: OperatorProfile = {
  id: '22222222-2222-2222-2222-222222222222',
  profile_id: '22222222-2222-2222-2222-222222222222',
  role: 'operator',
  full_name: 'Ramesh Patel (रमेश पटेल)',
  name: 'Ramesh Patel',
  mobile_number: '+91 94310 22345',
  phone: '+91 94310 22345',
  email: 'ramesh.greenfresh@fasalraksha.in',
  preferred_language: 'hi',
  preferredLanguage: 'hi',
  account_status: 'active',
  mobile_verified: true,
  designation: 'Manager',
  facility_id: 'facility-greenfresh',
  verification_status: 'verified',
  verification_notes: 'Verified by District Horticulture Office',
  consent_version: 'v1.0',
  consent_given_at: new Date().toISOString(),
  created_at: new Date().toISOString()
};

interface AuthContextType {
  user: Profile | null;
  role: ProfileRole | null;
  isAuthenticated: boolean;
  isMobileVerified: boolean;
  selectedRoleForSignup: ProfileRole | null;
  setSelectedRoleForSignup: (r: ProfileRole | null) => void;

  // Actions
  sendOtp: (phone: string) => Promise<{ success: boolean; message: string }>;
  verifyOtp: (phone: string, code: string) => Promise<boolean>;
  signupFarmer: (data: Partial<FarmerProfile>) => FarmerProfile;
  signupOperator: (data: Partial<OperatorProfile>) => OperatorProfile;
  loginAsDemoFarmer: () => FarmerProfile;
  loginAsDemoOperator: () => OperatorProfile;
  logout: () => void;
  updateCurrentProfile: (data: Partial<Profile | FarmerProfile | OperatorProfile>) => void;
  withdrawOptionalConsent: () => void;
  exportProfileJson: () => string;
  requestAccountDeletion: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Profile | null>(() => {
    try {
      const saved = localStorage.getItem('fasal_auth_user');
      return saved ? JSON.parse(saved) : SUNITA_DEVI_PROFILE;
    } catch {
      return SUNITA_DEVI_PROFILE;
    }
  });

  const [selectedRoleForSignup, setSelectedRoleForSignup] = useState<ProfileRole | null>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('fasal_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('fasal_auth_user');
    }
  }, [user]);

  const sendOtp = useCallback(async (phone: string) => {
    return await authService.sendMobileOtp(phone);
  }, []);

  const verifyOtp = useCallback(async (phone: string, code: string) => {
    try {
      await authService.verifyMobileOtp(phone, code);
      return true;
    } catch {
      return false;
    }
  }, []);

  const signupFarmer = useCallback((data: Partial<FarmerProfile>): FarmerProfile => {
    const newFarmer: FarmerProfile = {
      ...SUNITA_DEVI_PROFILE,
      id: `farmer-${Date.now()}`,
      profile_id: `farmer-${Date.now()}`,
      role: 'farmer',
      mobile_verified: true,
      account_status: 'active',
      verification_status: 'mobile_verified',
      created_at: new Date().toISOString(),
      ...data
    };
    setUser(newFarmer);
    return newFarmer;
  }, []);

  const signupOperator = useCallback((data: Partial<OperatorProfile>): OperatorProfile => {
    const newOperator: OperatorProfile = {
      ...RAMESH_PATEL_PROFILE,
      id: `operator-${Date.now()}`,
      profile_id: `operator-${Date.now()}`,
      role: 'operator',
      mobile_verified: true,
      account_status: 'active',
      verification_status: 'pending',
      created_at: new Date().toISOString(),
      ...data
    };
    setUser(newOperator);
    return newOperator;
  }, []);

  const loginAsDemoFarmer = useCallback(() => {
    setUser(SUNITA_DEVI_PROFILE);
    return SUNITA_DEVI_PROFILE;
  }, []);

  const loginAsDemoOperator = useCallback(() => {
    setUser(RAMESH_PATEL_PROFILE);
    return RAMESH_PATEL_PROFILE;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('fasal_auth_user');
  }, []);

  const updateCurrentProfile = useCallback((data: Partial<Profile | FarmerProfile | OperatorProfile>) => {
    setUser(prev => prev ? ({ ...prev, ...data } as Profile) : null);
  }, []);

  const withdrawOptionalConsent = useCallback(() => {
    if (!user) return;
    setUser(prev => prev ? ({
      ...prev,
      optional_consent_withdrawn: true,
      updated_at: new Date().toISOString()
    } as Profile) : null);
  }, [user]);

  const exportProfileJson = useCallback(() => {
    if (!user) return '{}';
    return JSON.stringify(user, null, 2);
  }, [user]);

  const requestAccountDeletion = useCallback(() => {
    if (!user) return;
    setUser(prev => prev ? ({
      ...prev,
      account_status: 'deactivated',
      updated_at: new Date().toISOString()
    } as Profile) : null);
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        isAuthenticated: Boolean(user && user.account_status !== 'deactivated'),
        isMobileVerified: Boolean(user?.mobile_verified),
        selectedRoleForSignup,
        setSelectedRoleForSignup,
        sendOtp,
        verifyOtp,
        signupFarmer,
        signupOperator,
        loginAsDemoFarmer,
        loginAsDemoOperator,
        logout,
        updateCurrentProfile,
        withdrawOptionalConsent,
        exportProfileJson,
        requestAccountDeletion
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};