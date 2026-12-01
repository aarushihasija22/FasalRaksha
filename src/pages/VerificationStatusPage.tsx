import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { VerificationBadge } from '../components/verification/VerificationBadge';
import { ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export const VerificationStatusPage: React.FC = () => {
  const { user, role } = useAuth();
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const vStatus = (user as any)?.verification_status || 'mobile_verified';

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-16 pt-4">
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">
          {isHi ? 'खाता सत्यापन स्थिति' : 'Account Verification Status'}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-gray-600">
          {isHi ? 'आपके खाते एवं सुविधा का वर्तमान सत्यापन स्तर' : 'Current verification badge and trust level'}
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-gray-200 shadow-rural space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <span className="text-xs font-bold uppercase text-gray-500">{role} Account</span>
            <h3 className="text-xl font-black text-gray-900">{user?.full_name || user?.name}</h3>
          </div>
          <VerificationBadge type={role === 'operator' ? 'operator' : 'farmer'} status={vStatus} size="lg" />
        </div>

        <div className="space-y-3 text-xs font-semibold text-gray-700">
          <div className="flex items-center justify-between p-3 bg-cream-50 rounded-xl">
            <span>Mobile Verification:</span>
            <span className="text-emerald-700 font-black flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Verified (+91 {user?.mobile_number?.replace(/\D/g, '') || '9876543210'})
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-cream-50 rounded-xl">
            <span>Consent Recorded:</span>
            <span className="text-gray-900 font-bold">Version v1.0 (Active)</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-cream-50 rounded-xl">
            <span>Account Status:</span>
            <span className="text-emerald-700 font-black">Active</span>
          </div>
        </div>

        <div className="pt-2">
          <Link
            to={role === 'operator' ? '/operator' : '/farmer/dashboard'}
            className="w-full inline-flex items-center justify-center gap-2 bg-agri-800 hover:bg-agri-900 text-white font-black text-sm py-3.5 px-6 rounded-2xl shadow active:scale-95 transition"
          >
            <span>Go to My Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};