import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { ValueLossComparison } from '../components/farmer/ValueLossComparison';
import { ActionCards } from '../components/farmer/ActionCard';
import { WhyAmISeeingThis } from '../components/farmer/WhyAmISeeingThis';
import { StorageRecommendationCard } from '../components/farmer/StorageRecommendationCard';
import { AudioPlayerModal } from '../components/common/AudioPlayerModal';
import { WhatsAppShareModal } from '../components/common/WhatsAppShareModal';
import { KrishiMitraModal } from '../components/common/KrishiMitraModal';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import {
  ShieldAlert,
  Clock,
  Warehouse,
  Volume2,
  MessageCircle,
  PhoneCall,
  ArrowRight,
  TrendingDown,
  Sparkles,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export const ResultPage: React.FC = () => {
  const { batchId } = useParams<{ batchId: string }>();
  const { t, language } = useLanguage();
  const { getBatchById, facilities } = useAppData();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [audioOpen, setAudioOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [krishiMitraOpen, setKrishiMitraOpen] = useState(false);

  const batch = getBatchById(batchId || 'batch-sunita-tomato') || getBatchById('batch-sunita-tomato')!;
  const greenFreshFacility = facilities.find((f) => f.id === 'facility-greenfresh') || facilities[0];

  const speechScript = isHi
    ? `नमस्ते सुनीता जी! आपकी 100 किलोग्राम टमाटर फसल की जांच पूरी हो गई है। फोटो में प्रारंभिक सड़न और फंगल संक्रमण के लक्षण मिले हैं। जोखिम स्तर उच्च है और आपके पास केवल 24 से 36 घंटे का सुरक्षित समय है। बिना किसी कार्रवाई के आपको ₹1,600 का नुकसान हो सकता है। तुरंत 3 कदम उठाएं: पहला, खराब टमाटर अलग करें। दूसरा, 60 किलोग्राम टमाटर पास के ग्रीनफ्रेश कोल्ड स्टोर में रखें जो 8 किलोमीटर दूर है। तीसरा, बची स्वस्थ फसल को 24 घंटे में मंडी में बेचें। इससे आप ₹1,350 का मूल्य सुरक्षित कर पाएंगी।`
    : `Hello Sunita Devi! Your 100 kg tomato harvest has been analyzed. Early spoilage and fungal risk detected with high urgency. Your safe selling window is 24 to 36 hours. Without action, potential loss is ₹1,600. Recommended actions: 1. Separate damaged tomatoes now. 2. Reserve 60 kg space at GreenFresh Cold Store 8 km away. 3. Sell healthy produce within 24 hours to protect ₹1,350 in harvest value.`;

  const handleSendToWhatsApp = () => {
    const dynamicMessage = isHi
      ? `🚨 *फसलरक्षा (FasalRaksha) तत्काल कृषि रिपोर्ट*\n\n` +
        `👤 *किसान:* ${batch.farmerName}\n` +
        `🌱 *फसल:* ${batch.cropType} (${batch.quantityKg} किग्रा)\n` +
        `⚠ *जोखिम:* ${batch.detectedIssue} (जोखिम स्तर: ${batch.riskLevel})\n` +
        `⏳ *सुरक्षित समय:* ${batch.safeWindowHoursMin}–${batch.safeWindowHoursMax} घंटे\n` +
        `💰 *सुरक्षित संभावित मूल्य:* ₹${batch.valueProtectedInr}\n\n` +
        `*जरूरी कदम:*\n` +
        `1. खराब टमाटर तुरंत अलग करें।\n` +
        `2. 60 किग्रा नजदीकी 'GreenFresh Cold Store' में रखें।\n` +
        `3. बची स्वस्थ फसल 24 घंटे में मंडी में बेचें।\n\n` +
        `📍 *शीतगृह:* GreenFresh Cold Store (8 किमी दूर, 180 किग्रा उपलब्ध)\n` +
        `📱 *फसलरक्षा किसान सहायता पोर्टल*`
      : `🚨 *FasalRaksha Urgent Post-Harvest Advisory*\n\n` +
        `👤 *Farmer:* ${batch.farmerName}\n` +
        `🌱 *Crop:* ${batch.cropType} (${batch.quantityKg} kg)\n` +
        `⚠ *Detected Risk:* ${batch.detectedIssue} (${batch.riskLevel} Risk)\n` +
        `⏳ *Safe Action Window:* ${batch.safeWindowHoursMin}–${batch.safeWindowHoursMax} hours\n` +
        `💰 *Estimated Value Protected:* ₹${batch.valueProtectedInr}\n\n` +
        `*3 Action Steps:*\n` +
        `1. Separate visibly damaged produce now.\n` +
        `2. Reserve cold storage at GreenFresh (8 km away).\n` +
        `3. Sell healthy produce within 24 hours.\n\n` +
        `📱 *FasalRaksha - Crop Protection Platform*`;

    const targetPhone = '917983860682';
    const encodedMessage = encodeURIComponent(dynamicMessage);
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedMessage}`;

    try {
      const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!win || win.closed || typeof win.closed === 'undefined') {
        window.location.href = whatsappUrl;
      }
    } catch {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Risk Alert Header Banner */}
      <div className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white rounded-3xl p-6 sm:p-8 shadow-rural-lg relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-white text-red-700 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
                {t.result.riskLevel}: {batch.riskLevel} (89% Confidence)
              </span>
              <PrototypeBadge className="bg-red-900/60 text-amber-200 border-red-500" />
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white">
              {batch.cropType}: {batch.detectedIssue}
            </h1>

            <p className="text-red-100 text-sm sm:text-base font-semibold">
              {isHi
                ? `किसान: ${batch.farmerName} | कुल मात्रा: ${batch.quantityKg} किग्रा`
                : `Farmer: ${batch.farmerName} | Total Quantity: ${batch.quantityKg} kg`}
            </p>
          </div>

          {/* Safe Window Countdown Pill */}
          <div className="shrink-0 bg-white/15 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/30 text-center space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-300">
              <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
              <span>{t.result.safeWindow}</span>
            </div>
            <p className="text-3xl sm:text-4xl font-black text-white">
              {batch.safeWindowHoursMin}–{batch.safeWindowHoursMax}{' '}
              <span className="text-sm font-bold text-red-200">{isHi ? 'घंटे' : 'hrs'}</span>
            </p>
          </div>
        </div>
      </div>

      {/* 4 Interactive Quick Action Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {/* Find Storage */}
        <Link
          to="/storage"
          className="flex flex-col items-center justify-center p-4 rounded-2xl bg-agri-800 hover:bg-agri-900 text-white font-extrabold text-center shadow-md active:scale-95 transition"
        >
          <Warehouse className="w-6 h-6 mb-1.5 text-emerald-300" />
          <span className="text-xs sm:text-sm">{t.result.findStorageBtn}</span>
        </Link>

        {/* Listen in Hindi */}
        <button
          type="button"
          onClick={() => setAudioOpen(true)}
          className="flex flex-col items-center justify-center p-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-center shadow-md active:scale-95 transition"
        >
          <Volume2 className="w-6 h-6 mb-1.5 text-white animate-pulse" />
          <span className="text-xs sm:text-sm">{t.result.listenHindiBtn}</span>
        </button>

        {/* Send to WhatsApp */}
        <button
          type="button"
          onClick={handleSendToWhatsApp}
          className="flex flex-col items-center justify-center p-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-center shadow-md active:scale-95 transition"
        >
          <MessageCircle className="w-6 h-6 mb-1.5 text-white" />
          <span className="text-xs sm:text-sm">{t.result.whatsappBtn}</span>
        </button>

        {/* Talk to Krishi Mitra */}
        <button
          type="button"
          onClick={() => setKrishiMitraOpen(true)}
          className="flex flex-col items-center justify-center p-4 rounded-2xl bg-tealAgri-700 hover:bg-tealAgri-800 text-white font-extrabold text-center shadow-md active:scale-95 transition"
        >
          <PhoneCall className="w-6 h-6 mb-1.5 text-amber-300" />
          <span className="text-xs sm:text-sm">{t.result.krishiMitraBtn}</span>
        </button>
      </div>

      {/* Dual Value Timeline Cards (If no action vs Recommended action) */}
      <ValueLossComparison batch={batch} language={language} />

      {/* Expandable "Why am I seeing this?" scientific explanation */}
      <WhyAmISeeingThis />

      {/* Exactly 3 Urgent Action Cards */}
      <ActionCards language={language} />

      {/* Best Cold Storage Recommendation Card */}
      <StorageRecommendationCard facility={greenFreshFacility} language={language} />

      {/* Audio Playback Modal */}
      <AudioPlayerModal
        isOpen={audioOpen}
        onClose={() => setAudioOpen(false)}
        textToRead={speechScript}
        language={language}
      />

      {/* WhatsApp Sharing Modal */}
      <WhatsAppShareModal
        isOpen={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        batch={batch}
        language={language}
      />

      {/* Krishi Mitra Helpline Modal */}
      <KrishiMitraModal
        isOpen={krishiMitraOpen}
        onClose={() => setKrishiMitraOpen(false)}
        language={language}
      />
    </div>
  );
};