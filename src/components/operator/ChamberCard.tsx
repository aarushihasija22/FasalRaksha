import React from 'react';
import { StorageChamber } from '../../types/database.types';
import { Thermometer, Droplets, AlertTriangle, ShieldCheck, AlertCircle, Clock } from 'lucide-react';

interface ChamberCardProps {
  chamber: StorageChamber;
  language: 'hi' | 'en';
}

export const ChamberCard: React.FC<ChamberCardProps> = ({ chamber, language }) => {
  const isHi = language === 'hi';

  const statusConfig = {
    optimal: {
      badge: isHi ? 'सामान्य (Optimal)' : 'Optimal',
      bg: 'bg-emerald-50 border-emerald-300 text-emerald-950',
      badgeBg: 'bg-emerald-600 text-white',
      tempColor: 'text-emerald-700',
    },
    warning: {
      badge: isHi ? 'चेतावनी' : 'Warning',
      bg: 'bg-amber-50 border-amber-300 text-amber-950',
      badgeBg: 'bg-amber-500 text-white',
      tempColor: 'text-amber-700',
    },
    high_risk: {
      badge: isHi ? 'उच्च जोखिम (High Risk)' : 'High Risk',
      bg: 'bg-orange-50 border-orange-400 text-orange-950',
      badgeBg: 'bg-orange-600 text-white',
      tempColor: 'text-orange-700',
    },
    critical: {
      badge: isHi ? 'गंभीर संकट (Critical)' : 'Critical',
      bg: 'bg-red-50 border-red-500 text-red-950',
      badgeBg: 'bg-red-600 text-white animate-pulse',
      tempColor: 'text-red-700',
    }
  }[chamber.status] || {
    badge: 'Unknown',
    bg: 'bg-gray-50 border-gray-300 text-gray-950',
    badgeBg: 'bg-gray-600 text-white',
    tempColor: 'text-gray-700'
  };

  const occupancyPercent = Math.round((chamber.occupied_kg / chamber.capacity_kg) * 100);

  return (
    <div className={`rounded-3xl p-6 border-3 shadow-rural hover:shadow-rural-lg transition-all ${statusConfig.bg}`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200/80">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
            {chamber.crop_type} Chamber
          </span>
          <h4 className="text-xl font-black text-gray-900">{chamber.chamber_code}</h4>
        </div>
        <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm ${statusConfig.badgeBg}`}>
          {statusConfig.badge}
        </span>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 my-5">
        {/* Temp */}
        <div className="bg-white/90 p-4 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 mb-1">
            <Thermometer className="w-4 h-4 text-red-500" />
            <span>{isHi ? 'तापमान' : 'Temperature'}</span>
          </div>
          <p className={`text-2xl sm:text-3xl font-black ${statusConfig.tempColor}`}>
            {chamber.temperature_c > 0 ? `+${chamber.temperature_c}°C` : `${chamber.temperature_c}°C`}
          </p>
        </div>

        {/* Humidity */}
        <div className="bg-white/90 p-4 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 mb-1">
            <Droplets className="w-4 h-4 text-blue-500" />
            <span>{isHi ? 'आर्द्रता (RH)' : 'Humidity'}</span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-blue-900">
            {chamber.humidity_percent}%
          </p>
        </div>
      </div>

      {/* Spoilage Risk Bar */}
      <div className="bg-white/90 p-3.5 rounded-2xl border border-gray-200 shadow-sm space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-gray-600">{isHi ? 'सड़न जोखिम' : 'Spoilage Risk'}:</span>
          <span className={chamber.spoilage_risk_percent > 50 ? 'text-red-700 font-extrabold' : 'text-emerald-700'}>
            {chamber.spoilage_risk_percent}%
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              chamber.spoilage_risk_percent > 60
                ? 'bg-red-600'
                : chamber.spoilage_risk_percent > 20
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
            style={{ width: `${chamber.spoilage_risk_percent}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center justify-between text-xs font-semibold text-gray-500">
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-gray-400" />
          <span>{chamber.updated_at}</span>
        </span>
        <span>
          {chamber.occupied_kg.toLocaleString()} / {chamber.capacity_kg.toLocaleString()} kg ({occupancyPercent}%)
        </span>
      </div>
    </div>
  );
};