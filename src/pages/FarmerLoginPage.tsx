import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { OtpInputModal } from '../components/auth/OtpInputModal';
import { DemoAccountPicker } from '../components/auth/DemoAccountPicker';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';

export const FarmerLoginPage: React.FC = () => {
  const { language } = useLanguage();
  const { sendOtp, loginAsDemoFarmer } = useAuth();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [mobileNumber, setMobileNumber] = useState('9876543210');
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sendOtp(mobileNumber);
      setIsOtpModalOpen(true);
    } catch {
      setIsOtpModalOpen(true);
    }
  };

  const handleVerified = () => {
    loginAsDemoFarmer();
    setIsOtpModalOpen(false);
    navigate('/farmer/dashboard');
  };

  return (
    <div className="max-w-md mx-auto space-y-8 pb-16 pt-4">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 px-3.5 py-1 rounded-full text-xs font-black uppercase">
          <span>👩‍🌾 {isHi ? 'किसान लॉगिन' : 'Farmer Login'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">
          {isHi ? 'अपने खाते में प्रवेश करें' : 'Farmer Sign In'}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-gray-600">
          {isHi ? 'ओटीपी सत्यापन के साथ तुरंत लॉगिन करें' : 'Sign in securely with Mobile OTP'}
        </p>
      </div>

      <form onSubmit={handleSendOtp} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-rural space-y-5">
        <div className="space-y-2">
          <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
            {isHi ? 'पंजीकृत मोबाइल नंबर' : 'Registered Mobile Number'}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 font-black text-sm">
              +91
            </div>
            <input
              type="tel"
              required
              maxLength={10}
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="9876543210"
              className="w-full pl-14 pr-4 py-3.5 rounded-2xl border-2 border-gray-300 focus:border-emerald-600 font-black text-lg text-gray-900 outline-none tracking-wide"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
        >
          <Phone className="w-5 h-5" />
          <span>{isHi ? 'ओटीपी प्राप्त करें' : 'Get Login OTP'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="text-center pt-2">
          <Link to="/farmer/signup" className="text-xs font-extrabold text-emerald-800 hover:underline">
            {isHi ? 'नया किसान खाता बनाएं →' : 'New Farmer? Create Account →'}
          </Link>
        </div>
      </form>

      <DemoAccountPicker />

      <OtpInputModal
        isOpen={isOtpModalOpen}
        onClose={() => setIsOtpModalOpen(false)}
        mobileNumber={`+91 ${mobileNumber}`}
        onVerified={handleVerified}
        language={language}
      />
    </div>
  );
};