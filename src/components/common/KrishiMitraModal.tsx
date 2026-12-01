import React, { useState } from 'react';
import { PhoneCall, PhoneOff, UserCheck, Shield, Mic, CheckCircle2, X } from 'lucide-react';

interface KrishiMitraModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'hi' | 'en';
}

export const KrishiMitraModal: React.FC<KrishiMitraModalProps> = ({ isOpen, onClose, language }) => {
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected'>('idle');

  if (!isOpen) return null;

  const startCall = () => {
    setCallState('calling');
    setTimeout(() => {
      setCallState('connected');
    }, 2000);
  };

  const endCall = () => {
    setCallState('idle');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-4 border-agri-600 text-center">
        {/* Officer Card */}
        <div className="flex flex-col items-center">
          <div className="relative mb-3">
            <div className="w-20 h-20 rounded-full bg-agri-100 border-4 border-agri-500 flex items-center justify-center text-agri-800 shadow-md">
              <UserCheck className="w-10 h-10" />
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">
              ✓
            </div>
          </div>

          <h3 className="text-xl font-extrabold text-gray-900">Dr. Rajesh Sharma (कृषि विशेषज्ञ)</h3>
          <p className="text-xs font-semibold text-agri-700">
            Block Agricultural Extension Officer, Samastipur District
          </p>
          <div className="mt-2 inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-xs px-2.5 py-0.5 rounded-full font-bold">
            <Shield className="w-3.5 h-3.5" />
            <span>Govt. Verified Kisan Mitra</span>
          </div>
        </div>

        {/* State Display */}
        <div className="my-6">
          {callState === 'idle' && (
            <div className="p-4 bg-cream-100 rounded-2xl border border-cream-300 text-sm text-gray-700 leading-relaxed font-medium">
              {language === 'hi'
                ? 'कृषि मित्र से सीधे बात करके अपनी टमाटर फसल के सुरक्षित भंडारण व मंडी भाव के बारे में सलाह लें।'
                : 'Connect directly with certified agricultural extension officer for personalized harvest preservation.'}
            </div>
          )}

          {callState === 'calling' && (
            <div className="py-4 space-y-3">
              <div className="inline-block p-4 rounded-full bg-amber-100 text-amber-700 animate-bounce">
                <PhoneCall className="w-8 h-8" />
              </div>
              <p className="font-bold text-gray-800 animate-pulse">
                {language === 'hi' ? 'कृषि मित्र से संपर्क किया जा रहा है...' : 'Connecting to Krishi Mitra...'}
              </p>
            </div>
          )}

          {callState === 'connected' && (
            <div className="p-4 bg-green-50 rounded-2xl border border-green-300 space-y-3 text-left">
              <div className="flex items-center justify-between text-xs font-bold text-green-800 border-b border-green-200 pb-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                  <span>Call Active (00:34)</span>
                </span>
                <span>HD Audio</span>
              </div>
              <p className="text-sm font-semibold text-green-950">
                🗣️ <em>&quot;नमस्ते सुनीता जी! मैंने आपकी फसल रिपोर्ट देखी है। तुरंत 60 किग्रा टमाटर ग्रीनफ्रेश कोल्ड स्टोर में भेजें ताकि सड़न से बचा जा सके।&quot;</em>
              </p>
            </div>
          )}
        </div>

        {/* Call Buttons */}
        <div className="flex items-center justify-center gap-4">
          {callState === 'idle' ? (
            <>
              <button
                onClick={onClose}
                className="px-5 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 font-bold text-sm text-gray-700"
              >
                {language === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                onClick={startCall}
                className="px-6 py-3.5 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-base shadow-lg shadow-green-600/30 flex items-center gap-2 active:scale-95 transition"
              >
                <PhoneCall className="w-5 h-5" />
                <span>{language === 'hi' ? 'कॉल शुरू करें' : 'Call Now'}</span>
              </button>
            </>
          ) : (
            <button
              onClick={endCall}
              className="px-8 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-base shadow-lg shadow-red-600/30 flex items-center gap-2 active:scale-95 transition"
            >
              <PhoneOff className="w-5 h-5" />
              <span>{language === 'hi' ? 'कॉल समाप्त करें' : 'End Call'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
