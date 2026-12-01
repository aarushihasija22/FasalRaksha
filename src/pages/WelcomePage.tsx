import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Sprout, Warehouse, ArrowRight, ShieldCheck, Sparkles, CheckCircle2, UserCheck } from 'lucide-react';
import { DemoAccountPicker } from '../components/auth/DemoAccountPicker';

export const WelcomePage: React.FC = () => {
  const { language } = useLanguage();
  const { setSelectedRoleForSignup } = useAuth();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const handleSelectRole = (role: 'farmer' | 'operator') => {
    if (setSelectedRoleForSignup) {
      setSelectedRoleForSignup(role);
    }
    if (role === 'farmer') {
      navigate('/farmer/signup');
    } else {
      navigate('/operator/signup');
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 pb-16 pt-2 sm:pt-6">
      {/* Top Floating App Branding Crest */}
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-agri-800 to-tealAgri-900 text-white p-3 shadow-lg flex items-center justify-center transform hover:scale-105 transition">
          <Sprout className="w-8 h-8 text-emerald-300" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight font-sans">
            FasalRaksha <span className="text-xs bg-saffron-500 text-white px-2 py-0.5 rounded-full font-bold uppercase ml-1">फसल रक्षा</span>
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-0.5">
            {isHi ? 'कटाई के बाद फसल सुरक्षा एवं शीतगृह आरक्षण' : 'Post-Harvest Crop Protection & Cold Storage Booking'}
          </p>
        </div>
      </div>

      {/* Main Single-Column Role Card Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-100 shadow-rural-lg space-y-6">
        {/* Card Header */}
        <div className="text-center space-y-1.5 pb-2">
          <h2 className="text-xl sm:text-2xl font-black text-gray-950">
            {isHi ? 'आप फसल रक्षा का उपयोग किस रूप में करना चाहते हैं?' : 'How do you want to use FasalRaksha?'}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-gray-500">
            {isHi ? 'अनुकूलित कृषि अनुभव प्राप्त करने के लिए अपनी भूमिका चुनें' : 'Choose your role to get a tailored agricultural experience'}
          </p>
        </div>

        {/* Stacked Single-Row Cards */}
        <div className="space-y-4">
          {/* Row 1: Farmer Card */}
          <div
            onClick={() => handleSelectRole('farmer')}
            className="group p-5 rounded-2xl border-2 border-emerald-200 hover:border-emerald-600 bg-white hover:bg-emerald-50/50 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md space-y-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition transform shadow-inner">
                👨‍🌾
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-base sm:text-lg text-gray-950 group-hover:text-emerald-900 transition uppercase tracking-wide">
                    {isHi ? 'किसान (FARMER)' : 'FARMER'}
                  </h3>
                  <span className="bg-emerald-100 text-emerald-900 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {isHi ? 'किसान' : 'Farmer'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1 leading-relaxed">
                  {isHi
                    ? 'फसलों का विश्लेषण करें, सुरक्षित समय जानें और पास का शीतगृह आरक्षित करें।'
                    : 'Analyze crops, find storage and protect your harvest.'}
                </p>
              </div>
            </div>

            {/* Action Row */}
            <div className="pt-3 border-t border-emerald-100 flex items-center justify-between text-xs font-black">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-emerald-800 group-hover:text-emerald-950 font-black group-hover:translate-x-0.5 transition"
              >
                <span>{isHi ? 'किसान के रूप में आगे बढ़ें' : 'Continue as Farmer'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/farmer/login"
                onClick={(e) => e.stopPropagation()}
                className="text-gray-500 hover:text-emerald-800 font-bold px-2 py-1 rounded-lg hover:bg-emerald-100/60 transition"
              >
                {isHi ? 'ओटीपी लॉगिन →' : 'OTP Login →'}
              </Link>
            </div>
          </div>

          {/* Row 2: Cold Storage Owner / Operator Card */}
          <div
            onClick={() => handleSelectRole('operator')}
            className="group p-5 rounded-2xl border-2 border-tealAgri-200 hover:border-tealAgri-600 bg-white hover:bg-tealAgri-50/50 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md space-y-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-tealAgri-100 text-tealAgri-800 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition transform shadow-inner">
                🏭
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-base sm:text-lg text-gray-950 group-hover:text-tealAgri-900 transition uppercase tracking-wide">
                    {isHi ? 'शीतगृह ऑपरेटर (COLD STORAGE OWNER)' : 'COLD STORAGE OWNER'}
                  </h3>
                  <span className="bg-tealAgri-100 text-tealAgri-900 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-tealAgri-200">
                    {isHi ? 'ऑपरेटर' : 'Operator'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1 leading-relaxed">
                  {isHi
                    ? 'अपनी सुविधा, कक्ष तापमान, लाइव अलर्ट और किसान आरक्षण प्रबंधित करें।'
                    : 'Manage your facility, chambers, bookings and alerts.'}
                </p>
              </div>
            </div>

            {/* Action Row */}
            <div className="pt-3 border-t border-tealAgri-100 flex items-center justify-between text-xs font-black">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-tealAgri-800 group-hover:text-tealAgri-950 font-black group-hover:translate-x-0.5 transition"
              >
                <span>{isHi ? 'ऑपरेटर के रूप में आगे बढ़ें' : 'Continue as Cold Storage Owner'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/operator/login"
                onClick={(e) => e.stopPropagation()}
                className="text-gray-500 hover:text-tealAgri-800 font-bold px-2 py-1 rounded-lg hover:bg-tealAgri-100/60 transition"
              >
                {isHi ? 'ऑपरेटर लॉगिन →' : 'Operator Login →'}
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center pt-2">
          <Link
            to="/farmer/signup"
            className="text-xs font-extrabold text-saffron-700 hover:text-saffron-800 underline underline-offset-4"
          >
            {isHi ? 'फसल रक्षा में नए हैं? नया खाता बनाएं' : 'New to FasalRaksha? Create an account'}
          </Link>
        </div>
      </div>

      {/* 1-Click Preloaded Demo Accounts Picker */}
      <DemoAccountPicker />
    </div>
  );
};