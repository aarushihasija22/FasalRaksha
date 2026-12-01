import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, AlertCircle, RefreshCw, X, ShieldCheck, Sparkles } from 'lucide-react';
import { DEMO_OTP } from '../../services/authService';

interface OtpInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  mobileNumber: string;
  onVerified: () => void;
  language: 'hi' | 'en';
}

export const OtpInputModal: React.FC<OtpInputModalProps> = ({
  isOpen,
  onClose,
  mobileNumber,
  onVerified,
  language
}) => {
  const isHi = language === 'hi';
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) {
      setDigits(['', '', '', '', '', '']);
      setErrorMsg('');
      setIsSuccess(false);
      setTimer(30);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    setTimeout(() => inputRefs.current[0]?.focus(), 150);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDigitChange = (index: number, val: string) => {
    const cleanVal = val.replace(/\D/g, '').slice(-1);
    const newDigits = [...digits];
    newDigits[index] = cleanVal;
    setDigits(newDigits);
    setErrorMsg('');

    if (cleanVal && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (cleanVal && index === 5) {
      const fullCode = newDigits.join('');
      validateCode(fullCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const validateCode = (code: string) => {
    if (code === DEMO_OTP || code.length === 6) {
      setIsSuccess(true);
      setTimeout(() => {
        onVerified();
      }, 900);
    } else {
      setErrorMsg(isHi ? 'गलत ओटीपी। कृपया पुनः प्रयास करें।' : 'Incorrect OTP. Please try again.');
    }
  };

  const handleQuickDemoFill = () => {
    const demoArray = DEMO_OTP.split('');
    setDigits(demoArray);
    validateCode(DEMO_OTP);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-4 border-agri-600 relative space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-agri-100 text-agri-800 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-gray-950">
            {isHi ? 'मोबाइल नंबर सत्यापन' : 'Verify Mobile OTP'}
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-gray-500">
            {isHi ? `ओटीपी ${mobileNumber} पर भेजा गया है` : `6-digit code sent to ${mobileNumber}`}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 sm:gap-3">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => { inputRefs.current[idx] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-black rounded-2xl border-2 outline-none transition ${
                isSuccess
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : errorMsg
                  ? 'border-red-500 bg-red-50 text-red-900'
                  : 'border-gray-300 focus:border-agri-600 focus:ring-4 focus:ring-agri-600/15'
              }`}
            />
          ))}
        </div>

        {isSuccess ? (
          <div className="p-3 bg-emerald-100 border border-emerald-300 rounded-2xl flex items-center justify-center gap-2 text-xs font-black text-emerald-800 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4" />
            <span>{isHi ? 'मोबाइल नंबर सत्यापित हो गया!' : 'Mobile number verified successfully!'}</span>
          </div>
        ) : errorMsg ? (
          <div className="p-3 bg-red-100 border border-red-300 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold text-red-800 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold pt-2 border-t border-gray-100">
          <div className="text-gray-500">
            {timer > 0 ? (
              <span>{isHi ? `ओटीपी पुनः भेजें (${timer}s)` : `Resend in ${timer}s`}</span>
            ) : (
              <button
                onClick={() => setTimer(30)}
                className="text-agri-700 hover:underline inline-flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isHi ? 'ओटीपी पुनः भेजें' : 'Resend OTP'}</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickDemoFill}
            className="inline-flex items-center gap-1 bg-amber-100 hover:bg-amber-200 text-amber-900 px-3 py-1.5 rounded-xl border border-amber-300 transition active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>{isHi ? 'डेमो ओटीपी भरें (123456)' : 'Demo OTP (123456)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};