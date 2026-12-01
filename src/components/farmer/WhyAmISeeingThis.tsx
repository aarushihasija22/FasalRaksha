import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, AlertCircle, Info, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const WhyAmISeeingThis: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  return (
    <div className="my-6 bg-cream-50 border-2 border-cream-300 rounded-3xl overflow-hidden shadow-sm transition">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 flex items-center justify-between text-left hover:bg-cream-100 transition focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-agri-100 text-agri-800 flex items-center justify-center">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-extrabold text-gray-900">
              {t.result.whyTitle}
            </h4>
            <p className="text-xs text-gray-600 font-semibold">
              {isHi ? 'सेंसर, मौसम और फसल विज्ञान पर आधारित विश्लेषण' : 'Scientific factors behind this advisory'}
            </p>
          </div>
        </div>
        <div className="p-2 rounded-full bg-white text-gray-700 shadow-sm">
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {expanded && (
        <div className="p-6 pt-2 border-t border-cream-300/80 bg-white/70 space-y-4 text-sm font-medium text-gray-800 animate-fadeIn">
          <ul className="space-y-3">
            {t.result.whyReasons.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  •
                </div>
                <span className="leading-relaxed">{reason}</span>
              </li>
            ))}
          </ul>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 flex items-start gap-3 text-xs text-amber-950 font-bold">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p>
              {isHi
                ? 'महत्वपूर्ण सूचना: फसलरक्षा एक प्रारंभिक निर्णय सहायता प्रणाली (Early Warning Tool) है और किसी प्रयोगशाला प्रमाणीकरण का विकल्प नहीं है।'
                : 'Disclaimer: FasalRaksha provides real-time early decision support and is not a certified laboratory diagnosis.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
