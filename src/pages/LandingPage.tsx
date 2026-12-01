import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import {
  Scan,
  ShieldCheck,
  Warehouse,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Heart,
  Database
} from 'lucide-react';
import { isLiveSupabase } from '../lib/supabase';

export const LandingPage: React.FC = () => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  return (
    <div className="space-y-16 pb-12">
      <section className="relative overflow-hidden bg-gradient-to-b from-agri-950 via-agri-900 to-agri-800 text-white rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-12 lg:p-16 shadow-rural-lg border-2 border-agri-700">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-saffron-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-agri-800/80 border border-agri-600/80 px-4 py-1.5 rounded-full shadow-inner">
            <Sparkles className="w-4 h-4 text-saffron-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="text-xs sm:text-sm font-bold text-agri-100">
              {isHi ? 'कटाई के बाद फसल सुरक्षा एवं त्वरित शीतगृह आरक्षण' : 'Post-Harvest Crop Protection & Cold-Storage Coordination'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white">
            “{t.hero.headline}”
          </h1>

          <p className="text-base sm:text-xl text-agri-100 max-w-2xl mx-auto font-medium leading-relaxed">
            {t.hero.subheadline}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/scan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-saffron-500 hover:bg-saffron-600 text-white font-extrabold text-lg py-4 px-8 rounded-2xl shadow-xl shadow-saffron-500/25 active:scale-95 transition transform"
            >
              <Scan className="w-6 h-6 stroke-[2.5]" />
              <span>{t.hero.checkCropBtn}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/storage"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white font-extrabold text-base py-4 px-7 rounded-2xl backdrop-blur-md border border-white/30 active:scale-95 transition"
            >
              <Warehouse className="w-5 h-5 text-emerald-300" />
              <span>{isHi ? 'नजदीकी शीतगृह देखें' : 'Find Nearby Cold Storage'}</span>
            </Link>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <PrototypeBadge />
            <span className="inline-flex items-center gap-1 bg-agri-800/90 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold border border-agri-600">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>PostgreSQL & RLS Active</span>
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-950">
            {isHi ? 'सरल 4-चरणीय सुरक्षा यात्रा' : 'Simple 4-Step Farmer Protection Journey'}
          </h2>
          <p className="text-gray-600 font-semibold text-sm mt-1">
            Scan crop → Know the risk → Reserve storage → Protect income
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.hero.steps.map((step, idx) => {
            const icons = [Scan, ShieldCheck, Warehouse, TrendingUp];
            const Icon = icons[idx];
            const colors = [
              'from-emerald-500 to-emerald-700',
              'from-amber-500 to-amber-700',
              'from-tealAgri-600 to-tealAgri-800',
              'from-saffron-500 to-saffron-600'
            ];

            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural hover:shadow-rural-lg hover:border-agri-400 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colors[idx]} text-white flex items-center justify-center shadow-md mb-4`}>
                    <Icon className="w-7 h-7 stroke-[2.2]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-1.5">{step.title}</h3>
                  <p className="text-sm text-gray-600 font-medium">{step.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-bold text-agri-700">
                  <span>Step 0{idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-cream-50 border-3 border-cream-300 rounded-3xl p-6 sm:p-10 shadow-rural-lg relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-amber-100 border-4 border-amber-400 p-2 flex items-center justify-center shadow-inner">
              <span className="text-5xl sm:text-6xl">👩‍🌾</span>
            </div>

            <div className="space-y-4 text-left">
              <div className="inline-flex items-center gap-2 bg-amber-200/80 text-amber-950 px-3.5 py-1 rounded-full text-xs font-black uppercase">
                <Heart className="w-3.5 h-3.5 text-red-600 fill-current" />
                <span>{t.hero.sunitaStoryTitle}</span>
              </div>

              <blockquote className="text-lg sm:text-xl font-bold text-gray-900 leading-relaxed italic">
                “{t.hero.sunitaStoryText}”
              </blockquote>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/result/batch-sunita-tomato"
                  className="inline-flex items-center gap-2 bg-agri-800 hover:bg-agri-900 text-white font-extrabold text-sm py-3 px-5 rounded-xl shadow active:scale-95 transition"
                >
                  <span>{isHi ? 'सुनीता देवी का विश्लेषण देखें' : 'View Sunita Devi’s Analysis'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <span className="text-xs font-bold text-gray-500">
                  📍 Rampur Village, Samastipur (100 kg Tomato Batch)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-agri-900 text-white rounded-3xl p-8 sm:p-10 shadow-rural border border-agri-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-agri-800">
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-amber-400">{t.hero.stats.valueProtected}</p>
              <p className="text-sm font-semibold text-agri-200">{t.hero.stats.valueProtectedLabel}</p>
            </div>
            <div className="space-y-1 pt-6 md:pt-0">
              <p className="text-3xl sm:text-4xl font-black text-emerald-400">{t.hero.stats.safeTime}</p>
              <p className="text-sm font-semibold text-agri-200">{t.hero.stats.safeTimeLabel}</p>
            </div>
            <div className="space-y-1 pt-6 md:pt-0">
              <p className="text-3xl sm:text-4xl font-black text-white">{t.hero.stats.storages}</p>
              <p className="text-sm font-semibold text-agri-200">{t.hero.stats.storagesLabel}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};