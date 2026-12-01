import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import {
  History,
  Sprout,
  Scan,
  ShieldCheck,
  AlertTriangle,
  Clock,
  Warehouse,
  CheckCircle2,
  Calendar,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

export const MyBatchesPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { batches, bookings } = useAppData();
  const isHi = language === 'hi';

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-agri-100 text-agri-900 px-3 py-1 rounded-full text-xs font-extrabold">
              <History className="w-3.5 h-3.5 text-agri-700" />
              <span>{isHi ? 'किसान फसल इतिहास' : 'Crop History & Batches'}</span>
            </span>
            <PrototypeBadge size="sm" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-950 mt-2">{t.myBatches.title}</h1>
          <p className="text-sm text-gray-600 font-semibold mt-1">
            {t.myBatches.subtitle}
          </p>
        </div>

        <Link
          to="/scan"
          className="inline-flex items-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white font-extrabold text-sm py-3 px-6 rounded-2xl shadow active:scale-95 transition self-start"
        >
          <Scan className="w-4 h-4" />
          <span>{t.myBatches.checkNewBtn}</span>
        </Link>
      </div>

      {/* Batches Grid */}
      <div className="space-y-6">
        {batches.map((b) => {
          const isHighRisk = b.riskLevel === 'High' || b.riskLevel === 'Critical';
          const booking = bookings.find((bk) => bk.batchId === b.id || bk.bookingCode === b.bookingId);
          const isConfirmed = b.bookingStatus === 'Confirmed' || booking?.status === 'Confirmed';
          const isPending = b.bookingStatus === 'Pending' || booking?.status === 'Pending';

          return (
            <div
              key={b.id}
              className={`bg-white rounded-3xl p-6 sm:p-8 border-3 shadow-rural hover:shadow-rural-lg transition-all space-y-6 ${
                isConfirmed
                  ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                  : isHighRisk
                  ? 'border-red-200'
                  : 'border-gray-200'
              }`}
            >
              {/* Top Row: Crop & Badges */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                    <img src={b.imageUrl || '/demo-crops/healthy-tomato.svg'} alt={b.cropType} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-black text-gray-900">{b.cropType} ({b.quantityKg} kg)</h3>
                      <span className="text-xs font-mono font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-lg border border-gray-300">
                        {b.id.substring(0, 14)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">
                      {isHi ? 'कटाई तारीख:' : 'Harvested:'} {new Date(b.harvestTimestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Risk Badge */}
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-full uppercase ${
                      isHighRisk ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {t.myBatches.risk}: {b.riskLevel}
                  </span>

                  {/* Booking Badge */}
                  {isConfirmed ? (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-black px-3.5 py-1 rounded-full shadow">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t.myBatches.statuses.Confirmed}</span>
                    </span>
                  ) : isPending ? (
                    <span className="inline-flex items-center gap-1.5 bg-amber-400 text-gray-950 text-xs font-black px-3.5 py-1 rounded-full animate-pulse">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t.myBatches.statuses.Pending} (ID: {b.bookingId || 'GF-1042'})</span>
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                      {b.bookingStatus || 'Assessed'}
                    </span>
                  )}
                </div>
              </div>

              {/* Assessment Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold text-gray-800">
                <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">{t.myBatches.safeWindow}</span>
                  <span className="text-sm font-black text-gray-900">{b.safeWindowHoursMin}–{b.safeWindowHoursMax} hrs</span>
                </div>
                <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">{isHi ? 'पहचानी गई समस्या' : 'Detected Issue'}</span>
                  <span className="text-sm font-black text-red-700 truncate block">{b.detectedIssue}</span>
                </div>
                <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">{isHi ? 'सुरक्षित मूल्य' : 'Value Protected'}</span>
                  <span className="text-sm font-black text-emerald-700">₹{b.valueProtectedInr}</span>
                </div>
                <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">{t.myBatches.lastAction}</span>
                  <span className="text-sm font-bold text-gray-900 truncate block">{b.lastActionSummary || 'Ready'}</span>
                </div>
              </div>

              {/* Visual Action Timeline */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
                <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider mb-2">
                  {t.myBatches.timelineTitle}
                </h4>
                <div className="space-y-2 text-xs font-semibold text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-gray-400">08:00 AM:</span>
                    <span>Harvested 100 kg Tomatoes at Rampur Village</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <span className="text-gray-400">08:30 AM:</span>
                    <span>FasalRaksha Vision Scan: Fungal risk flagged, ₹1,350 value protection window activated</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${isConfirmed ? 'bg-emerald-600' : 'bg-amber-500'}`} />
                    <span className="text-gray-400">09:15 AM:</span>
                    <span>
                      {isConfirmed
                        ? 'GreenFresh Cold Store Operator ACCEPTED reservation #GF-1042. Safe space locked!'
                        : 'Reservation request #GF-1042 sent to GreenFresh Cold Store (60 kg)'}
                    </span>
                  </div>
                </div>
              </div>

              {/* View Full Report CTA */}
              <div className="flex items-center justify-between pt-2">
                <Link
                  to={`/result/${b.id}`}
                  className="inline-flex items-center gap-2 text-agri-800 hover:text-agri-900 font-extrabold text-sm hover:underline"
                >
                  <span>{isHi ? 'विस्तृत रिपोर्ट एवं परामर्श देखें' : 'View Full Diagnostic Report'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {isPending && (
                  <Link
                    to="/operator"
                    className="text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-xl border border-amber-300 transition"
                  >
                    {isHi ? 'ऑपरेटर डैशबोर्ड से स्वीकृति दें →' : 'Simulate Operator Accept →'}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
