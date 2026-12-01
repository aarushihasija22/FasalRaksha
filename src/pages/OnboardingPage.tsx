import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { CropCard } from '../components/farmer/CropCard';
import { CropType, Language } from '../types';
import { Sprout, User, Phone, MapPin, Calendar, Clock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { PrototypeBadge } from '../components/common/PrototypeBadge';

export const OnboardingPage: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { farmer, registerFarmer } = useAppData();
  const navigate = useNavigate();

  const isHi = language === 'hi';

  const [name, setName] = useState(farmer.name || '');
  const [phone, setPhone] = useState(farmer.phone || '');
  const [village, setVillage] = useState(farmer.village || '');
  const [district, setDistrict] = useState(farmer.district || '');
  const [selectedCrop, setSelectedCrop] = useState<CropType>('Tomato');
  const [quantityKg, setQuantityKg] = useState<number>(100);
  const [harvestDate, setHarvestDate] = useState<string>(new Date().toISOString().slice(0, 16));

  const cropOptions: { type: CropType; label: string; emoji: string; desc: string }[] = [
    { type: 'Tomato', label: t.onboarding.crops.Tomato, emoji: '🍅', desc: isHi ? 'अति संवेदनशील / 24-48h' : 'Highly perishable' },
    { type: 'Potato', label: t.onboarding.crops.Potato, emoji: '🥔', desc: isHi ? 'मध्यम अवधि / 3-6 माह' : 'Extended storage' },
    { type: 'Mango', label: t.onboarding.crops.Mango, emoji: '🥭', desc: isHi ? 'ऋतु फल / 3-7 दिन' : 'Seasonal perishable' },
    { type: 'Apple', label: t.onboarding.crops.Apple, emoji: '🍎', desc: isHi ? 'शीत नियंत्रित / 6 माह' : 'Cold controlled' },
    { type: 'Other', label: t.onboarding.crops.Other, emoji: '🌾', desc: isHi ? 'अन्य फल व सब्जी' : 'Other produce' },
  ];

  const handleQuickFillSunita = () => {
    setName('Sunita Devi (सुनीता देवी)');
    setPhone('+91 98765 43210');
    setVillage('Rampur');
    setDistrict('Samastipur');
    setSelectedCrop('Tomato');
    setQuantityKg(100);
    setLanguage('hi');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const registered = registerFarmer({
      name: name || 'Sunita Devi',
      phone: phone || '+91 98765 43210',
      village: village || 'Rampur',
      district: district || 'Samastipur',
      preferredLanguage: language
    });

    // Save temporary onboarding draft for next scan step
    sessionStorage.setItem(
      'fasalraksha_current_draft',
      JSON.stringify({
        farmerId: registered.id,
        farmerName: registered.name,
        cropType: selectedCrop,
        quantityKg,
        harvestDate
      })
    );

    navigate('/scan');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-agri-100 text-agri-900 px-4 py-1 rounded-full text-xs font-extrabold">
          <Sprout className="w-4 h-4 text-agri-700" />
          <span>{isHi ? 'चरण 1: किसान एवं फसल प्रोफाइल' : 'Step 1: Farmer & Crop Registration'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">{t.onboarding.title}</h1>
        <p className="text-sm sm:text-base text-gray-600 font-medium max-w-xl mx-auto">
          {t.onboarding.subtitle}
        </p>

        {/* Quick Fill Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleQuickFillSunita}
            className="inline-flex items-center gap-2 bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-400 font-extrabold text-xs sm:text-sm py-2 px-4 rounded-xl shadow-sm active:scale-95 transition"
          >
            <Sparkles className="w-4 h-4 text-amber-700" />
            <span>{t.onboarding.quickFillSunita}</span>
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-gray-200 shadow-rural space-y-8">
        {/* Section 1: Farmer Info */}
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-gray-900 pb-2 border-b border-gray-100 flex items-center gap-2">
            <User className="w-5 h-5 text-agri-700" />
            <span>{isHi ? 'किसान की व्यक्तिगत जानकारी' : 'Farmer Personal Details'}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.onboarding.name}</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.onboarding.namePlaceholder}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 focus:ring-4 focus:ring-agri-600/10 font-bold text-gray-900 text-sm outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.onboarding.phone}</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.onboarding.phonePlaceholder}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 focus:ring-4 focus:ring-agri-600/10 font-bold text-gray-900 text-sm outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.onboarding.village}</label>
              <input
                type="text"
                required
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder={t.onboarding.villagePlaceholder}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 focus:ring-4 focus:ring-agri-600/10 font-bold text-gray-900 text-sm outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.onboarding.district}</label>
              <input
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder={t.onboarding.districtPlaceholder}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 focus:ring-4 focus:ring-agri-600/10 font-bold text-gray-900 text-sm outline-none transition"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Crop Selector (Large visual cards) */}
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-gray-900 pb-2 border-b border-gray-100 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-agri-700" />
            <span>{t.onboarding.cropType}</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {cropOptions.map((opt) => (
              <CropCard
                key={opt.type}
                type={opt.type}
                label={opt.label.split(' (')[0]}
                selected={selectedCrop === opt.type}
                onSelect={(type) => setSelectedCrop(type)}
                emoji={opt.emoji}
                description={opt.desc}
              />
            ))}
          </div>
        </div>

        {/* Section 3: Quantity & Harvest Date */}
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-gray-900 pb-2 border-b border-gray-100 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-agri-700" />
            <span>{isHi ? 'मात्रा और कटाई का समय' : 'Harvest Quantity & Timestamp'}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.onboarding.quantity}</label>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  required
                  value={quantityKg}
                  onChange={(e) => setQuantityKg(Number(e.target.value))}
                  placeholder={t.onboarding.quantityPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 font-black text-gray-900 text-base outline-none pr-16"
                />
                <span className="absolute right-4 top-3.5 text-xs font-bold text-gray-500 uppercase">
                  {isHi ? 'किग्रा (kg)' : 'kg'}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.onboarding.harvestDateTime}</label>
              <input
                type="datetime-local"
                required
                value={harvestDate}
                onChange={(e) => setHarvestDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 font-bold text-gray-900 text-sm outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <PrototypeBadge />
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-agri-800 hover:bg-agri-900 text-white font-extrabold text-base py-4 px-8 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <span>{t.onboarding.submitBtn}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};
