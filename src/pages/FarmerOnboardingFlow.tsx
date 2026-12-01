import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { VerificationBadge } from '../components/verification/VerificationBadge';
import { SoilType, CropType } from '../types';
import { User, MapPin, Sprout, ShieldCheck, ArrowRight, Sparkles, CheckCircle2, Info, ChevronDown, ChevronUp } from 'lucide-react';

export const FarmerOnboardingFlow: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const { signupFarmer } = useAuth();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [step, setStep] = useState<3 | 4>(3); // Step 3: Profile -> Step 4: Verification Status

  // Required Fields
  const [fullName, setFullName] = useState('Sunita Devi (सुनीता देवी)');
  const [prefLang, setPrefLang] = useState<'hi' | 'en'>(language);
  const [village, setVillage] = useState('Rampur');
  const [district, setDistrict] = useState('Samastipur');
  const [state, setState] = useState('Bihar');
  const [primaryCrop, setPrimaryCrop] = useState<CropType>('Tomato');

  // Optional Fields
  const [showOptional, setShowOptional] = useState(false);
  const [farmSize, setFarmSize] = useState<number | ''>(2.5);
  const [farmSizeUnit, setFarmSizeUnit] = useState<'Acre' | 'Hectare'>('Acre');
  const [soilType, setSoilType] = useState<SoilType>('Alluvial');
  const [fpoName, setFpoName] = useState('Samastipur Kisan Samriddhi FPO');
  const [alternateContact, setAlternateContact] = useState('+91 98765 43211');

  // Step 4 Verification choice
  const [verificationChoice, setVerificationChoice] = useState<'mobile' | 'community' | 'doc'>('mobile');

  const soilOptions: SoilType[] = ['Alluvial', 'Black', 'Red', 'Sandy', 'Loamy', 'Clay', 'Other', 'Not sure'];
  const cropOptions: CropType[] = ['Tomato', 'Potato', 'Mango', 'Apple', 'Other'];

  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4);
  };

  const handleStep4Finish = () => {
    const mobileNumber = sessionStorage.getItem('fasal_farmer_signup_mobile') || '+91 98765 43210';
    signupFarmer({
      full_name: fullName,
      name: fullName,
      mobile_number: mobileNumber,
      phone: mobileNumber,
      preferred_language: prefLang,
      preferredLanguage: prefLang,
      village,
      district,
      state,
      primary_crop: primaryCrop,
      farm_size: farmSize ? Number(farmSize) : undefined,
      farm_size_unit: farmSizeUnit,
      soil_type: soilType,
      fpo_name: fpoName,
      alternate_contact: alternateContact,
      verification_status: verificationChoice === 'community' ? 'community_pending' : 'mobile_verified'
    });

    setLanguage(prefLang);
    navigate('/farmer/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16 pt-4">
      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-3 text-xs font-black">
        <span className={`px-3.5 py-1.5 rounded-full ${step === 3 ? 'bg-emerald-700 text-white shadow' : 'bg-emerald-100 text-emerald-900'}`}>
          {isHi ? 'चरण 3: किसान प्रोफाइल' : 'Step 3: Basic Profile'}
        </span>
        <span className="text-gray-400">→</span>
        <span className={`px-3.5 py-1.5 rounded-full ${step === 4 ? 'bg-emerald-700 text-white shadow' : 'bg-gray-100 text-gray-500'}`}>
          {isHi ? 'चरण 4: सत्यापन स्थिति' : 'Step 4: Verification Status'}
        </span>
      </div>

      {step === 3 ? (
        <form onSubmit={handleStep3Submit} className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-200 shadow-rural space-y-8 animate-fadeIn">
          <div className="text-center space-y-2 pb-4 border-b border-gray-100">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950">
              {isHi ? 'मूल किसान विवरण दर्ज करें' : 'Basic Farmer Profile'}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-gray-600">
              {isHi ? 'आपकी फसल का सटीक मूल्यांकन और नजदीकी शीतगृह खोजने के लिए' : 'Used to estimate crop risk and match nearby cold stores'}
            </p>
          </div>

          {/* Required Fields */}
          <div className="space-y-4">
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-700" />
              <span>{isHi ? 'अनिवार्य जानकारी (Required Information)' : 'Required Details'}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  {isHi ? 'पूरा नाम (Full Name) *' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Sunita Devi"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-600 font-bold text-gray-900 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  {isHi ? 'पसंदीदा भाषा (Preferred Language) *' : 'Preferred Language *'}
                </label>
                <select
                  value={prefLang}
                  onChange={(e) => setPrefLang(e.target.value as 'hi' | 'en')}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-600 font-bold text-gray-900 text-sm outline-none bg-white"
                >
                  <option value="hi">हिंदी (Hindi)</option>
                  <option value="en">English</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  {isHi ? 'गांव (Village) *' : 'Village *'}
                </label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="Rampur"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-600 font-bold text-gray-900 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  {isHi ? 'जिला (District) *' : 'District *'}
                </label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="Samastipur"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-600 font-bold text-gray-900 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  {isHi ? 'राज्य (State) *' : 'State *'}
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Bihar"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-600 font-bold text-gray-900 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  {isHi ? 'मुख्य फसल (Primary Crop) *' : 'Primary Crop Currently Grown *'}
                </label>
                <select
                  value={primaryCrop}
                  onChange={(e) => setPrimaryCrop(e.target.value as CropType)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-600 font-bold text-gray-900 text-sm outline-none bg-white"
                >
                  {cropOptions.map((crop) => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Optional Fields Accordion */}
          <div className="space-y-4 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setShowOptional(!showOptional)}
              className="w-full flex items-center justify-between p-3.5 bg-cream-50 hover:bg-cream-100 rounded-2xl border border-cream-300 text-left transition"
            >
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-amber-700" />
                <span className="text-xs sm:text-sm font-black text-gray-900">
                  {isHi ? 'खेत का आकार व मिट्टी विवरण (वैकल्पिक)' : 'Optional Farm Details (Size, Soil, FPO)'}
                </span>
              </div>
              {showOptional ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
            </button>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs font-semibold text-amber-900">
              💬 “{isHi
                ? 'खेत का आकार और मिट्टी की जानकारी वैकल्पिक है। यह भविष्य की सिफारिशों को बेहतर बनाने में मदद करती है लेकिन फसल की जांच के लिए आवश्यक नहीं है।'
                : 'Farm size and soil information are optional. They help us improve future recommendations but are not needed to check your crop.'}”
            </div>

            {showOptional && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 animate-fadeIn">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isHi ? 'खेत का आकार (Farm Size)' : 'Farm Size'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      step="0.1"
                      value={farmSize}
                      onChange={(e) => setFarmSize(e.target.value === '' ? '' : Number(e.target.value))}
                      placeholder="2.5"
                      className="px-3 py-2.5 rounded-xl border border-gray-300 font-bold text-sm outline-none"
                    />
                    <select
                      value={farmSizeUnit}
                      onChange={(e) => setFarmSizeUnit(e.target.value as any)}
                      className="px-3 py-2.5 rounded-xl border border-gray-300 font-bold text-sm bg-white outline-none"
                    >
                      <option value="Acre">Acre (एकड़)</option>
                      <option value="Hectare">Hectare (हेक्टेयर)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isHi ? 'मिट्टी का प्रकार (Soil Type)' : 'Soil Type'}
                  </label>
                  <select
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value as SoilType)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 font-bold text-sm bg-white outline-none"
                  >
                    {soilOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isHi ? 'FPO / सहकारी संस्था का नाम' : 'FPO / Cooperative Name'}
                  </label>
                  <input
                    type="text"
                    value={fpoName}
                    onChange={(e) => setFpoName(e.target.value)}
                    placeholder="Samastipur Kisan FPO"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 font-bold text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isHi ? 'वैकल्पिक संपर्क नंबर' : 'Alternate Contact Number'}
                  </label>
                  <input
                    type="tel"
                    value={alternateContact}
                    onChange={(e) => setAlternateContact(e.target.value)}
                    placeholder="+91 98765 00000"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 font-bold text-sm outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <span>{isHi ? 'सत्यापन स्थिति पर आगे बढ़ें' : 'Continue to Verification Status'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      ) : (
        /* Step 4: Farmer Verification Status Card */
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-200 shadow-rural space-y-8 animate-fadeIn">
          <div className="text-center space-y-2 pb-4 border-b border-gray-100">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950">
              {isHi ? 'किसान खाता सत्यापन स्थिति' : 'Farmer Verification Status'}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-gray-600">
              {isHi ? 'आपकी बुनियादी जानकारी तैयार है। सत्यापन स्तर चुनें।' : 'Select your verification level to continue'}
            </p>
          </div>

          {/* Clean Status Card */}
          <div className="bg-emerald-50 rounded-2xl p-5 border-2 border-emerald-200 space-y-3">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-gray-600">Mobile Verified:</span>
              <span className="text-emerald-800 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Yes (हाँ)</span>
              </span>
            </div>
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-gray-600">Farm Profile:</span>
              <span className="text-emerald-800">Complete (पूर्ण)</span>
            </div>
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-gray-600">Farmer Verification:</span>
              <span className="text-gray-500 font-bold">Optional (वैकल्पिक)</span>
            </div>
          </div>

          {/* 3 Verification Choices */}
          <div className="space-y-3">
            <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
              {isHi ? 'सत्यापन विकल्प चुनें' : 'Choose Verification Option'}
            </label>

            {/* Option 1 */}
            <div
              onClick={() => setVerificationChoice('mobile')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-start gap-3 ${
                verificationChoice === 'mobile'
                  ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/20'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
            >
              <input
                type="radio"
                name="vChoice"
                checked={verificationChoice === 'mobile'}
                onChange={() => setVerificationChoice('mobile')}
                className="mt-1 accent-emerald-600"
              />
              <div>
                <p className="font-black text-sm text-gray-900">
                  {isHi ? 'मोबाइल-सत्यापित खाते के साथ जारी रखें (अनुशंसित)' : 'Continue with mobile-verified account (Recommended)'}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  {isHi ? 'फसल जांच, मार्गदर्शन और शीतगृह बुकिंग तुरंत उपलब्ध।' : 'Instant access to crop scanning, guidance and storage reservations.'}
                </p>
              </div>
            </div>

            {/* Option 2 */}
            <div
              onClick={() => setVerificationChoice('community')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-start gap-3 ${
                verificationChoice === 'community'
                  ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/20'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
            >
              <input
                type="radio"
                name="vChoice"
                checked={verificationChoice === 'community'}
                onChange={() => setVerificationChoice('community')}
                className="mt-1 accent-emerald-600"
              />
              <div>
                <p className="font-black text-sm text-gray-900">
                  {isHi ? 'FPO / सहकारी / कृषि मित्र के माध्यम से सत्यापन का अनुरोध करें' : 'Request verification through FPO / cooperative / Krishi Mitra'}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  {isHi ? 'सत्यापन के बाद “Community Verified” बैज प्राप्त होगा।' : 'Awards “Community Verified” badge after peer coordinator review.'}
                </p>
              </div>
            </div>

            {/* Option 3 */}
            <div
              onClick={() => setVerificationChoice('doc')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-start gap-3 ${
                verificationChoice === 'doc'
                  ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/20'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
            >
              <input
                type="radio"
                name="vChoice"
                checked={verificationChoice === 'doc'}
                onChange={() => setVerificationChoice('doc')}
                className="mt-1 accent-emerald-600"
              />
              <div>
                <p className="font-black text-sm text-gray-900">
                  {isHi ? 'वैकल्पिक प्रमाण दस्तावेज़ अपलोड करें (डेमो)' : 'Upload optional proof document (Demo only with consent)'}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  {isHi ? 'केवल प्रोटोटाइप प्रदर्शन के लिए। आधार की मांग कभी नहीं की जाती।' : 'For prototype demo only. Aadhaar / Bank details never requested.'}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStep4Finish}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>{isHi ? 'किसान डैशबोर्ड में प्रवेश करें' : 'Enter Farmer Dashboard'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};