import React from 'react';
import { CropBatch } from '../../types';
import { TrendingDown, ShieldCheck, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PrototypeBadge } from '../common/PrototypeBadge';

interface ValueLossComparisonProps {
  batch: CropBatch;
  language: 'hi' | 'en';
}

export const ValueLossComparison: React.FC<ValueLossComparisonProps> = ({ batch, language }) => {
  const isHi = language === 'hi';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      {/* Card 1: If No Action Taken */}
      <div className="bg-red-50/70 border-3 border-red-200 rounded-3xl p-6 sm:p-7 shadow-rural hover:shadow-md transition">
        <div className="flex items-center justify-between pb-4 border-b border-red-200/80">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-100 flex items-center justify-center text-red-600">
              <TrendingDown className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-red-950">
                {isHi ? '1. यदि कोई कदम नहीं उठाया गया:' : '1. If no action is taken:'}
              </h3>
              <p className="text-xs font-bold text-red-700">
                {isHi ? 'सड़न व गर्मी से मूल्य में भारी गिरावट' : 'Value collapse without intervention'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {/* Today */}
          <div className="flex items-center justify-between p-3.5 bg-white/90 rounded-2xl border border-red-100 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-sm font-bold text-gray-800">{isHi ? 'आज' : 'Today'}:</span>
            </div>
            <span className="text-base sm:text-lg font-black text-gray-900">
              ₹{batch.expectedValueTodayInr.toLocaleString('en-IN')}{' '}
              <span className="text-xs font-semibold text-gray-500">{isHi ? 'अपेक्षित मूल्य' : 'expected'}</span>
            </span>
          </div>

          {/* Tomorrow */}
          <div className="flex items-center justify-between p-3.5 bg-white/90 rounded-2xl border border-amber-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-sm font-bold text-gray-800">{isHi ? 'कल (24 घंटे बाद)' : 'Tomorrow (24h)'}:</span>
            </div>
            <span className="text-base sm:text-lg font-black text-amber-900">
              ₹{batch.expectedValueTomorrowInr.toLocaleString('en-IN')}{' '}
              <span className="text-xs font-bold text-red-600">(-₹{batch.expectedValueTodayInr - batch.expectedValueTomorrowInr})</span>
            </span>
          </div>

          {/* In 48h */}
          <div className="flex items-center justify-between p-3.5 bg-red-100/90 rounded-2xl border border-red-300 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
              <span className="text-sm font-black text-red-950">{isHi ? '48 घंटे में' : 'In 48 hours'}:</span>
            </div>
            <span className="text-base sm:text-lg font-black text-red-700">
              ₹{batch.expectedValue48hInr.toLocaleString('en-IN')}{' '}
              <span className="text-xs font-extrabold text-red-800">(-₹{batch.expectedValueTodayInr - batch.expectedValue48hInr})</span>
            </span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-red-200 flex items-center justify-between text-xs text-red-800 font-bold">
          <span>{isHi ? 'अनुमानित कुल नुकसान' : 'Potential total loss'}: ₹{batch.potentialLossInr}</span>
          <PrototypeBadge size="sm" />
        </div>
      </div>

      {/* Card 2: Recommended Action */}
      <div className="bg-gradient-to-br from-emerald-50 to-agri-50/80 border-3 border-emerald-500 rounded-3xl p-6 sm:p-7 shadow-rural-lg relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-200/40 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />

        <div className="flex items-center justify-between pb-4 border-b border-emerald-200 relative">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-emerald-950">
                {isHi ? '2. अनुशंसित कदम (Recommended):' : '2. Recommended action:'}
              </h3>
              <p className="text-xs font-bold text-emerald-700">
                {isHi ? 'अधिकतम मुनाफा व फसल सुरक्षा' : 'Maximum profit & preservation'}
              </p>
            </div>
          </div>
          <span className="bg-emerald-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
            {isHi ? 'सुरक्षित' : 'Protected'}
          </span>
        </div>

        {/* 3 Step Recommendation List */}
        <div className="mt-5 space-y-3 relative">
          <div className="flex items-start gap-3 p-3 bg-white/95 rounded-2xl border border-emerald-200 shadow-sm">
            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
              1
            </div>
            <p className="text-sm font-bold text-gray-800">
              {isHi ? 'दिखने में खराब टमाटर तुरंत अलग करें' : 'Sort visibly damaged produce immediately'}
            </p>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/95 rounded-2xl border border-emerald-200 shadow-sm">
            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
              2
            </div>
            <p className="text-sm font-bold text-gray-800">
              {isHi ? '60 किग्रा अच्छी फसल पास के शीतगृह में रखें' : 'Store 60 kg in a nearby available cold storage'}
            </p>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/95 rounded-2xl border border-emerald-200 shadow-sm">
            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
              3
            </div>
            <p className="text-sm font-bold text-gray-800">
              {isHi ? 'शेष स्वस्थ उपज को 24 घंटे में मंडी में बेचें' : 'Sell remaining healthy crop within 24 hours'}
            </p>
          </div>
        </div>

        {/* Protected Value Banner */}
        <div className="mt-5 p-4 bg-emerald-700 text-white rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs font-semibold text-emerald-100">
              {isHi ? 'अनुशंसित कदम से सुरक्षित मूल्य' : 'Expected value protected'}
            </p>
            <p className="text-2xl font-black tracking-tight text-amber-300">
              ₹{batch.valueProtectedInr.toLocaleString('en-IN')}
            </p>
          </div>
          <CheckCircle2 className="w-8 h-8 text-emerald-200" />
        </div>
      </div>
    </div>
  );
};
