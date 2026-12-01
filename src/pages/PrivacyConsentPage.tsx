import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Download, Trash2, Undo2, CheckCircle2, Lock, FileText } from 'lucide-react';

export const PrivacyConsentPage: React.FC = () => {
  const { language } = useLanguage();
  const { user, withdrawOptionalConsent, exportProfileJson, requestAccountDeletion } = useAuth();
  const isHi = language === 'hi';

  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [consentWithdrawn, setConsentWithdrawn] = useState(false);
  const [deletionRequested, setDeletionRequested] = useState(false);

  const handleDownload = () => {
    const jsonStr = exportProfileJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fasalraksha-profile-${user?.id || 'data'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handleWithdrawConsent = () => {
    withdrawOptionalConsent();
    setConsentWithdrawn(true);
  };

  const handleDeleteRequest = () => {
    if (window.confirm(isHi ? 'क्या आप खाता हटाने का अनुरोध दर्ज करना चाहते हैं?' : 'Are you sure you want to request account deletion?')) {
      requestAccountDeletion();
      setDeletionRequested(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16 pt-4">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-950 px-3.5 py-1 rounded-full text-xs font-black uppercase">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>{isHi ? 'डेटा गोपनीयता व नियंत्रण' : 'Data Privacy & Consent Controls'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">
          {isHi ? 'आपकी जानकारी, आपका पूरा नियंत्रण' : 'Your Data & Privacy Controls'}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-gray-600 max-w-xl mx-auto">
          “{isHi
            ? 'हम आपकी फसल, कटाई और स्थान के विवरण का उपयोग केवल उपयुक्त भंडारण और त्वरित कार्रवाई का सुझाव देने के लिए करते हैं। हम कभी आपका व्यक्तिगत डेटा नहीं बेचते।'
            : 'We use your crop, harvest and location details to suggest suitable storage and actions. We do not sell your personal data.'}”
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural space-y-2">
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">1</span>
            <span>{isHi ? 'क्या जानकारी एकत्र की जाती है?' : 'What Information is Collected?'}</span>
          </h3>
          <p className="text-xs text-gray-600 font-medium leading-relaxed">
            • Mobile number (for login & reservation SMS)<br />
            • Village & district (to calculate distance to cold stores)<br />
            • Crop photo & batch weight (to estimate safe selling window)
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural space-y-2">
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">2</span>
            <span>{isHi ? 'यह जानकारी क्यों एकत्र की जाती है?' : 'Why is it Collected?'}</span>
          </h3>
          <p className="text-xs text-gray-600 font-medium leading-relaxed">
            • To prevent harvest loss before spoilage spreads.<br />
            • To match you with nearby cold storage that has available capacity.<br />
            • To send booking confirmation references.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural space-y-2">
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">3</span>
            <span>{isHi ? 'अनिवार्य बनाम वैकल्पिक जानकारी' : 'Required vs Optional Fields'}</span>
          </h3>
          <p className="text-xs text-gray-600 font-medium leading-relaxed">
            • <b>Required:</b> Name, Mobile, Village, Crop type.<br />
            • <b>Optional:</b> Farm size, soil type, FPO name.<br />
            • <b>Never Asked:</b> Aadhaar number, bank credentials, land title deeds.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural space-y-2">
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">4</span>
            <span>{isHi ? 'आपकी जानकारी कौन देख सकता है?' : 'Who Can See Your Data?'}</span>
          </h3>
          <p className="text-xs text-gray-600 font-medium leading-relaxed">
            • <b>You:</b> Full access to all your batches and scans.<br />
            • <b>Cold-Storage Operator:</b> Only sees your booking request when you explicitly reserve storage.<br />
            • <b>Third Parties:</b> Zero access.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-rural space-y-6">
        <h2 className="text-lg font-black text-gray-950 pb-3 border-b border-gray-100">
          {isHi ? 'डेटा नियंत्रण व निर्यात (User Action Controls)' : 'Manage & Export Your Profile Data'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={handleDownload}
            className="p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/50 hover:bg-emerald-100 text-left transition active:scale-95 space-y-2"
          >
            <Download className="w-6 h-6 text-emerald-700" />
            <h4 className="font-black text-sm text-gray-900">{isHi ? 'मेरा डेटा डाउनलोड करें' : 'Download My Profile Data'}</h4>
            <p className="text-xs text-gray-600">Export a complete JSON archive of your profile, batches, and bookings.</p>
            {downloadSuccess && (
              <span className="text-xs font-black text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Downloaded!
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleWithdrawConsent}
            className="p-5 rounded-2xl border-2 border-amber-300 bg-amber-50/50 hover:bg-amber-100 text-left transition active:scale-95 space-y-2"
          >
            <Undo2 className="w-6 h-6 text-amber-700" />
            <h4 className="font-black text-sm text-gray-900">{isHi ? 'वैकल्पिक सहमति वापस लें' : 'Withdraw Optional Consent'}</h4>
            <p className="text-xs text-gray-600">Opt out of optional farm-size and soil analytics while keeping crop scanning active.</p>
            {consentWithdrawn && (
              <span className="text-xs font-black text-amber-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Consent Withdrawn
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleDeleteRequest}
            className="p-5 rounded-2xl border-2 border-red-300 bg-red-50/50 hover:bg-red-100 text-left transition active:scale-95 space-y-2"
          >
            <Trash2 className="w-6 h-6 text-red-700" />
            <h4 className="font-black text-sm text-gray-900">{isHi ? 'खाता हटाने का अनुरोध' : 'Request Account Deletion'}</h4>
            <p className="text-xs text-gray-600">Permanently delete your profile, crop scans, and personal records from our system.</p>
            {deletionRequested && (
              <span className="text-xs font-black text-red-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Deletion Request Logged
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};