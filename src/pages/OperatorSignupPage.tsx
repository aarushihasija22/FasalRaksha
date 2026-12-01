import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Warehouse, ArrowRight, CheckSquare, Square } from 'lucide-react';

export const OperatorSignupPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [authMethod, setAuthMethod] = useState<'mobile' | 'email'>('mobile');
  const [identifier, setIdentifier] = useState('9431022345');
  const [password, setPassword] = useState('password123');
  const [consentChecked, setConsentChecked] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentChecked) {
      setErrorMsg(isHi ? 'कृपया आगे बढ़ने के लिए सहमति दें।' : 'Please check the consent checkbox to continue.');
      return;
    }
    sessionStorage.setItem('fasal_operator_signup_id', identifier);
    navigate('/operator/onboarding');
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 pb-16 pt-4">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-tealAgri-100 text-tealAgri-900 px-3.5 py-1 rounded-full text-xs font-black uppercase">
          <span>🏢 {isHi ? 'शीतगृह ऑपरेटर पंजीकरण' : 'Operator Registration'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">
          {isHi ? 'ऑपरेटर खाता निर्माण' : 'Step 1: Create Operator Account'}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-gray-600">
          {isHi ? 'अपने शीतगृह को पंजीकृत करें और किसानों के आरक्षण प्रबंधित करें' : 'Register your facility to receive farmer crop bookings'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-tealAgri-200 shadow-rural space-y-6">
        <div className="flex rounded-2xl bg-gray-100 p-1 border border-gray-200">
          <button
            type="button"
            onClick={() => { setAuthMethod('mobile'); setIdentifier('9431022345'); }}
            className={`flex-1 py-2.5 rounded-xl font-black text-xs transition ${
              authMethod === 'mobile' ? 'bg-white text-tealAgri-900 shadow-sm' : 'text-gray-500'
            }`}
          >
            {isHi ? 'मोबाइल नंबर द्वारा' : 'Mobile Number'}
          </button>
          <button
            type="button"
            onClick={() => { setAuthMethod('email'); setIdentifier('ramesh.greenfresh@fasalraksha.in'); }}
            className={`flex-1 py-2.5 rounded-xl font-black text-xs transition ${
              authMethod === 'email' ? 'bg-white text-tealAgri-900 shadow-sm' : 'text-gray-500'
            }`}
          >
            {isHi ? 'ईमेल द्वारा' : 'Email Address'}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-black text-gray-700 mb-1">
              {authMethod === 'mobile' ? (isHi ? 'मोबाइल नंबर *' : 'Mobile Number *') : (isHi ? 'ईमेल पता *' : 'Email Address *')}
            </label>
            <input
              type={authMethod === 'mobile' ? 'tel' : 'email'}
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={authMethod === 'mobile' ? '9431022345' : 'operator@coldstorage.in'}
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-gray-300 focus:border-tealAgri-600 font-bold text-gray-900 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-gray-700 mb-1">
              {isHi ? 'पासवर्ड (Password) *' : 'Password *'}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-gray-300 focus:border-tealAgri-600 font-bold text-gray-900 text-sm outline-none"
            />
          </div>
        </div>

        <div
          onClick={() => setConsentChecked(!consentChecked)}
          className="p-4 rounded-2xl border-2 border-cream-300 bg-cream-50 hover:bg-cream-100/80 cursor-pointer transition flex items-start gap-3"
        >
          <div className="mt-0.5 text-tealAgri-700">
            {consentChecked ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-gray-400" />}
          </div>
          <div className="space-y-1 text-xs font-semibold text-gray-700">
            <p className="leading-relaxed">
              “{isHi
                ? 'मैं सहमत हूं कि फसल रक्षा मेरे संपर्क और शीतगृह विवरण का उपयोग किसानों के साथ समन्वय और क्षमता प्रबंधन के लिए कर सकती है।'
                : 'I agree that FasalRaksha may use my contact and facility details to coordinate reservations and publish verified storage capacity to farmers.'}”
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-100 border border-red-300 text-red-800 rounded-xl text-xs font-bold">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-tealAgri-700 hover:bg-tealAgri-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
        >
          <Warehouse className="w-5 h-5" />
          <span>{isHi ? 'ऑपरेटर खाता बनाएं' : 'Create Operator Account'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="text-center pt-2">
          <Link to="/operator/login" className="text-xs font-extrabold text-tealAgri-800 hover:underline">
            {isHi ? 'पहले से पंजीकृत हैं? ऑपरेटर लॉगिन करें →' : 'Already registered? Operator Login →'}
          </Link>
        </div>
      </form>
    </div>
  );
};