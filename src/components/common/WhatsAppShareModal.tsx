import React, { useState } from 'react';
import { MessageCircle, Check, Copy, X, Share2 } from 'lucide-react';
import { CropBatch } from '../../types';

interface WhatsAppShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  batch: CropBatch;
  language: 'hi' | 'en';
}

export const WhatsAppShareModal: React.FC<WhatsAppShareModalProps> = ({
  isOpen,
  onClose,
  batch,
  language
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const advisoryText = language === 'hi'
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

  const handleCopy = () => {
    navigator.clipboard.writeText(advisoryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const targetPhone = '917983860682';
    const encodedMessage = encodeURIComponent(advisoryText);
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedMessage}`;

    try {
      const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!win || win.closed || typeof win.closed === 'undefined') {
        window.location.href = whatsappUrl;
      }
    } catch {
      window.location.href = whatsappUrl;
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                {language === 'hi' ? 'व्हाट्सएप पर शेयर करें' : 'Share to WhatsApp'}
              </h3>
              <p className="text-xs text-gray-500">
                {language === 'hi' ? 'फसलरक्षा हेल्पलाइन (+91 79838 60682) को तुरंत भेजें' : 'Send summary directly to FasalRaksha'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs font-mono text-emerald-950 whitespace-pre-line max-h-56 overflow-y-auto leading-relaxed">
          {advisoryText}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 hover:bg-gray-50 active:scale-95 transition"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-green-700">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{language === 'hi' ? 'कॉपी करें' : 'Copy Text'}</span>
              </>
            )}
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm shadow-lg shadow-green-600/30 active:scale-95 transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{language === 'hi' ? 'व्हाट्सएप खोलें' : 'Open WhatsApp'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};