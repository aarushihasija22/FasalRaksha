import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { OtpInputModal } from '../components/auth/OtpInputModal';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import { Phone, ShieldCheck, ArrowRight, CheckSquare, Square, Sparkles } from 'lucide-react';

export const FarmerSignupPage: React.FC = () => {
  const { language } = useLanguage();
  const { sendOtp } = useAuth();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [mobileNumber, setMobileNumber] = useState('9876543210');
  const [consentChecked, setConsentChecked] = useState(true);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentChecked) {
      setErrorMsg(isHi ? 'कृपया आगे बढ़ने के लिए सहमति दें।' : 'Please check the consent checkbox to continue.');
      return;
    }
    if (mobileNumber.replace(/\D/g, '').length < 10) {
      setErrorMsg(isHi ? 'कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);
    try {
      await sendOtp(mobileNumber);
      setIsLoading(false);
      setIsOtpModalOpen(true);
    } catch {
      setIsLoading(false);
      setIsOtpModalOpen(true); // Fallback for local demo
    }
  };

  const handleOtpVerified = () => {
    setIsOtpModalOpen(false);
    sessionStorage.setItem('fasal_farmer_signup_mobile', mobileNumber);
    navigate('/farmer/onboarding');
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 pb-16 pt-4">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 px-3.5 py-1 rounded-full text-xs font-black uppercase">
          <span>👩‍🌾 {isHi ? 'किसान खाता निर्माण' : 'Farmer Registration'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">
          {isHi ? 'मोबाइल नंबर सत्यापन' : 'Step 1: Account Verification'}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-gray-600">
          {isHi
            ? 'केवल मोबाइल ओटीपी द्वारा त्वरित पंजीकरण। कोई आधार या बैंक खाता विवरण की आवश्यकता नहीं।'
            : 'Quick mobile verification. No Aadhaar or land record documents required.'}
        </p>
      </div>

      <form onSubmit={handleSendOtp} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-rural space-y-6">
        {/* Mobile number field */}
        <div className="space-y-2">
          <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
            {isHi ? 'मोबाइल नंबर (Mobile Number) *' : 'Mobile Number (Required) *'}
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
              className="w-full pl-14 pr-4 py-3.5 rounded-2xl border-2 border-gray-300 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/15 font-black text-lg text-gray-900 outline-none transition tracking-wide"
            />
          </div>
        </div>

        {/* Required Consent Checkbox */}
        <div
          onClick={() => setConsentChecked(!consentChecked)}
          className="p-4 rounded-2xl border-2 border-cream-300 bg-cream-50 hover:bg-cream-100/80 cursor-pointer transition flex items-start gap-3"
        >
          <div className="mt-0.5 text-emerald-700">
            {consentChecked ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-gray-400" />}
          </div>
          <div className="space-y-1 text-xs font-semibold text-gray-700">
            <p className="leading-relaxed">
              “{isHi
                ? 'मैं सहमत हूं कि फसल रक्षा मेरे संपर्क और खेत की जानकारी का उपयोग केवल फसल-जोखिम मार्गदर्शन, शीतगृह सिफारिशों और बुकिंग अपडेट प्रदान करने के लिए कर सकती है।'
                : 'I agree that FasalRaksha may use my contact and farm information only to provide crop-risk guidance, storage recommendations and booking updates.'}”
            </p>
            <span className="text-[11px] text-gray-500 font-bold block">
              {isHi ? 'सहमति संस्करण: v1.0 (अनिवार्य)' : 'Consent Version: v1.0 (Required for service)'}
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-100 border border-red-300 text-red-800 rounded-xl text-xs font-bold">
            {errorMsg}
          </div>
        )}

        <div className="space-y-3 pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <Phone className="w-5 h-5" />
            <span>{isHi ? 'ओटीपी भेजें (Send OTP)' : 'Send OTP'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="text-center pt-2">
            <Link to="/farmer/login" className="text-xs font-extrabold text-emerald-800 hover:underline">
              {isHi ? 'पहले से खाता है? किसान लॉगिन करें →' : 'Already have an account? Farmer Login →'}
            </Link>
          </div>
        </div>
      </form>

      <OtpInputModal
        isOpen={isOtpModalOpen}
        onClose={() => setIsOtpModalOpen(false)}
        mobileNumber={`+91 ${mobileNumber}`}
        onVerified={handleOtpVerified}
        language={language}
      />
    </div>
  );
};