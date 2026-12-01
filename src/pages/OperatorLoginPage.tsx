import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { DemoAccountPicker } from '../components/auth/DemoAccountPicker';
import { Warehouse, ArrowRight } from 'lucide-react';

export const OperatorLoginPage: React.FC = () => {
  const { language } = useLanguage();
  const { loginAsDemoOperator } = useAuth();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [email, setEmail] = useState('ramesh.greenfresh@fasalraksha.in');
  const [password, setPassword] = useState('password123');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsDemoOperator();
    navigate('/operator');
  };

  return (
    <div className="max-w-md mx-auto space-y-8 pb-16 pt-4">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-tealAgri-100 text-tealAgri-900 px-3.5 py-1 rounded-full text-xs font-black uppercase">
          <span>🏢 {isHi ? 'ऑपरेटर लॉगिन' : 'Operator Sign In'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">
          {isHi ? 'कंट्रोल रूम में प्रवेश करें' : 'Operator Sign In'}
        </h1>
      </div>

      <form onSubmit={handleLogin} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-tealAgri-200 shadow-rural space-y-5">
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-black text-gray-700 mb-1">
              {isHi ? 'ईमेल या मोबाइल नंबर' : 'Email or Mobile Number'}
            </label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-300 focus:border-tealAgri-600 font-bold text-sm text-gray-900 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-gray-700 mb-1">
              {isHi ? 'पासवर्ड' : 'Password'}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-300 focus:border-tealAgri-600 font-bold text-sm text-gray-900 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-tealAgri-700 hover:bg-tealAgri-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
        >
          <Warehouse className="w-5 h-5" />
          <span>{isHi ? 'ऑपरेटर लॉगिन करें' : 'Sign In to Facility'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="text-center pt-2">
          <Link to="/operator/signup" className="text-xs font-extrabold text-tealAgri-800 hover:underline">
            {isHi ? 'नया ऑपरेटर खाता पंजीकृत करें →' : 'Register New Cold Storage Facility →'}
          </Link>
        </div>
      </form>

      <DemoAccountPicker />
    </div>
  );
};