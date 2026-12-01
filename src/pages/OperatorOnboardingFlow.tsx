import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { OperatorDesignation, OperatorVerificationStatus } from '../types';
import { Warehouse, Building2, ShieldCheck, ArrowRight, CheckCircle2, FileUp, Sparkles } from 'lucide-react';

export const OperatorOnboardingFlow: React.FC = () => {
  const { language } = useLanguage();
  const { signupOperator } = useAuth();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [currentStep, setCurrentStep] = useState<2 | 3 | 4>(2);

  // Step 2 Identity
  const [fullName, setFullName] = useState('Ramesh Patel (रमेश पटेल)');
  const [designation, setDesignation] = useState<OperatorDesignation>('Manager');
  const [mobile, setMobile] = useState('+91 94310 22345');
  const [email, setEmail] = useState('ramesh.greenfresh@fasalraksha.in');

  // Step 3 Facility Details
  const [facilityName, setFacilityName] = useState('GreenFresh Cold Store (ग्रीनफ्रेश कोल्ड स्टोर)');
  const [village, setVillage] = useState('Samastipur Rural');
  const [district, setDistrict] = useState('Samastipur');
  const [state, setState] = useState('Bihar');
  const [address, setAddress] = useState('Plot 12, Agri Corridor Road, Samastipur Rural');
  const [totalCapacityKg, setTotalCapacityKg] = useState<number>(50000);
  const [pricePerKgDay, setPricePerKgDay] = useState<number>(1.50);
  const [chambersCount, setChambersCount] = useState<number>(3);
  const [acceptedCrops, setAcceptedCrops] = useState('Tomato, Potato, Mango, Apple');
  const [gstNumber, setGstNumber] = useState('10ABCDE1234F1Z5');

  // Step 4 Verification Method
  const [verificationMethod, setVerificationMethod] = useState<'document' | 'manual_review' | 'demo'>('demo');

  const handleFinish = () => {
    signupOperator({
      full_name: fullName,
      name: fullName,
      designation,
      mobile_number: mobile,
      phone: mobile,
      email,
      verification_status: verificationMethod === 'demo' ? 'verified' : 'pending',
      verification_notes: 'Facility registration received and verified.'
    });

    navigate('/operator');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16 pt-4">
      {/* Steps Indicator */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 text-xs font-black">
        <span className={`px-3 py-1.5 rounded-full ${currentStep === 2 ? 'bg-tealAgri-700 text-white' : 'bg-tealAgri-100 text-tealAgri-900'}`}>
          {isHi ? '2. ऑपरेटर पहचान' : '2. Identity'}
        </span>
        <span className="text-gray-300">→</span>
        <span className={`px-3 py-1.5 rounded-full ${currentStep === 3 ? 'bg-tealAgri-700 text-white' : 'bg-gray-100 text-gray-500'}`}>
          {isHi ? '3. शीतगृह विवरण' : '3. Facility Details'}
        </span>
        <span className="text-gray-300">→</span>
        <span className={`px-3 py-1.5 rounded-full ${currentStep === 4 ? 'bg-tealAgri-700 text-white' : 'bg-gray-100 text-gray-500'}`}>
          {isHi ? '4. सत्यापन अनुरोध' : '4. Verification'}
        </span>
      </div>

      {currentStep === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-tealAgri-200 shadow-rural space-y-6 animate-fadeIn">
          <div className="text-center space-y-2 pb-3 border-b border-gray-100">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950">
              {isHi ? 'ऑपरेटर व्यक्तिगत पहचान' : 'Step 2: Operator Identity'}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-gray-600">
              {isHi ? 'शीतगृह प्रबंधन के लिए अधिकृत संपर्क' : 'Authorized contact for storage operations'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-gray-700 mb-1">Designation at Facility *</label>
              <select
                value={designation}
                onChange={(e) => setDesignation(e.target.value as OperatorDesignation)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none bg-white"
              >
                <option value="Owner">Owner (मालिक)</option>
                <option value="Manager">Manager (प्रबंधक)</option>
                <option value="Supervisor">Supervisor (पर्यवेक्षक)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-700 mb-1">Mobile Number *</label>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-gray-700 mb-1">Official Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCurrentStep(3)}
            className="w-full inline-flex items-center justify-center gap-2 bg-tealAgri-700 hover:bg-tealAgri-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <span>{isHi ? 'शीतगृह विवरण पर आगे बढ़ें' : 'Continue to Facility Details'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {currentStep === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-tealAgri-200 shadow-rural space-y-6 animate-fadeIn">
          <div className="text-center space-y-2 pb-3 border-b border-gray-100">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950">
              {isHi ? 'शीतगृह क्षमता व विवरण' : 'Step 3: Facility Details'}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-gray-600">
              {isHi ? 'किसानों को दिखाए जाने वाले दर एवं क्षमता' : 'Capacity, accepted crops, and pricing for farmers'}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-gray-700 mb-1">Cold-Storage Name *</label>
              <input
                type="text"
                required
                value={facilityName}
                onChange={(e) => setFacilityName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">Village / Town *</label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">District *</label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-700 mb-1">Physical Address *</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">Total Capacity (kg) *</label>
                <input
                  type="number"
                  required
                  value={totalCapacityKg}
                  onChange={(e) => setTotalCapacityKg(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">Price / kg / day (₹) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={pricePerKgDay}
                  onChange={(e) => setPricePerKgDay(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">Storage Chambers Count *</label>
                <input
                  type="number"
                  required
                  value={chambersCount}
                  onChange={(e) => setChambersCount(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">Accepted Crop Types *</label>
                <input
                  type="text"
                  required
                  value={acceptedCrops}
                  onChange={(e) => setAcceptedCrops(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">GST / Registration No. (Optional)</label>
                <input
                  type="text"
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-tealAgri-600 font-bold text-sm outline-none"
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCurrentStep(4)}
            className="w-full inline-flex items-center justify-center gap-2 bg-tealAgri-700 hover:bg-tealAgri-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <span>{isHi ? 'सत्यापन अनुरोध पर आगे बढ़ें' : 'Continue to Verification Request'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {currentStep === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-tealAgri-200 shadow-rural space-y-6 animate-fadeIn">
          <div className="text-center space-y-2 pb-3 border-b border-gray-100">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950">
              {isHi ? 'सत्यापन अनुरोध' : 'Step 4: Facility Verification'}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-gray-600">
              “{isHi ? 'सत्यापन के बाद आपका शीतगृह किसानों को दिखाई देगा।' : 'Your storage facility will become visible to farmers after verification.'}”
            </p>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
              {isHi ? 'सत्यापन विधि चुनें' : 'Select Verification Method'}
            </label>

            <div
              onClick={() => setVerificationMethod('demo')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-start gap-3 ${
                verificationMethod === 'demo'
                  ? 'border-tealAgri-600 bg-tealAgri-50 ring-2 ring-tealAgri-600/20'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <input type="radio" checked={verificationMethod === 'demo'} onChange={() => {}} className="mt-1 accent-tealAgri-600" />
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-black text-sm text-gray-900">Demo Verified Facility (Instant Demo Approval)</p>
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                </div>
                <p className="text-xs text-gray-600 mt-0.5">
                  Pre-approved for demonstration. Enables immediate farmer reservation testing.
                </p>
              </div>
            </div>

            <div
              onClick={() => setVerificationMethod('document')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-start gap-3 ${
                verificationMethod === 'document'
                  ? 'border-tealAgri-600 bg-tealAgri-50 ring-2 ring-tealAgri-600/20'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <input type="radio" checked={verificationMethod === 'document'} onChange={() => {}} className="mt-1 accent-tealAgri-600" />
              <div>
                <p className="font-black text-sm text-gray-900">Upload Cold-Storage License / Business Document</p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Private Supabase Storage upload. Reviewed within 24 hours.
                </p>
              </div>
            </div>

            <div
              onClick={() => setVerificationMethod('manual_review')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-start gap-3 ${
                verificationMethod === 'manual_review'
                  ? 'border-tealAgri-600 bg-tealAgri-50 ring-2 ring-tealAgri-600/20'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <input type="radio" checked={verificationMethod === 'manual_review'} onChange={() => {}} className="mt-1 accent-tealAgri-600" />
              <div>
                <p className="font-black text-sm text-gray-900">Request Manual Verification by FasalRaksha Admin</p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Physical / phone coordination with District Horticulture Department.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-cream-50 rounded-2xl border border-cream-300 text-xs font-semibold text-gray-700 space-y-1">
            <span className="font-black text-gray-900 block">Verification Lifecycle:</span>
            <p>• Draft / Pending facilities are not shown in farmer search.</p>
            <p>• Verified facilities receive instant booking requests.</p>
          </div>

          <button
            type="button"
            onClick={handleFinish}
            className="w-full inline-flex items-center justify-center gap-2 bg-tealAgri-700 hover:bg-tealAgri-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>{isHi ? 'ऑपरेटर कंट्रोल रूम में प्रवेश करें' : 'Enter Operator Control Room'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};