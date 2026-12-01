import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useBackendData } from '../context/BackendDataContext';
import { ChamberCard } from '../components/operator/ChamberCard';
import { TelemetryChart } from '../components/operator/TelemetryChart';
import { PendingBookingsList } from '../components/operator/PendingBookingsList';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import { LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';

export const OperatorDashboardPage: React.FC = () => {
  const { t, language } = useLanguage();
  const {
    chambers,
    bookings,
    alerts,
    telemetryHistory,
    acceptBooking,
    rejectBooking,
    lastSensorTickTime
  } = useBackendData();
  const isHi = language === 'hi';

  const totalCap = chambers.reduce((acc, c) => acc + (c.capacity_kg || c.capacityKg || 0), 0);
  const occupiedCap = chambers.reduce((acc, c) => acc + (c.occupied_kg || c.occupiedKg || 0), 0);
  const availCap = Math.max(0, totalCap - occupiedCap);
  const unackAlerts = alerts.filter((a) => a.status === 'active' || !a.isAcknowledged);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-agri-100 text-agri-900 px-3 py-1 rounded-full text-xs font-extrabold">
              <LayoutDashboard className="w-3.5 h-3.5 text-agri-700" />
              <span>GreenFresh Cold Store (Operator Control Room)</span>
            </span>
            <PrototypeBadge size="sm" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-950 mt-2">{t.operator.title}</h1>
          <p className="text-sm text-gray-600 font-semibold mt-1">
            {t.operator.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 self-start">
          <div className="bg-white px-3.5 py-2 rounded-2xl border border-gray-200 text-xs font-bold text-gray-600 shadow-sm flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span>Live Telemetry: {lastSensorTickTime}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border-2 border-gray-200 shadow-rural space-y-1">
          <span className="text-xs font-bold text-gray-500 uppercase">{t.operator.totalCapacity}</span>
          <p className="text-2xl sm:text-3xl font-black text-gray-900">{totalCap.toLocaleString()} kg</p>
          <p className="text-[11px] text-gray-400 font-semibold">3 Cold Chambers</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-gray-200 shadow-rural space-y-1">
          <span className="text-xs font-bold text-gray-500 uppercase">{t.operator.occupiedCapacity}</span>
          <p className="text-2xl sm:text-3xl font-black text-amber-700">{occupiedCap.toLocaleString()} kg</p>
          <p className="text-[11px] text-amber-600 font-bold">{Math.round((occupiedCap / (totalCap || 1)) * 100)}% Utilized</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-gray-200 shadow-rural space-y-1">
          <span className="text-xs font-bold text-gray-500 uppercase">{t.operator.availableCapacity}</span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-700">{availCap.toLocaleString()} kg</p>
          <p className="text-[11px] text-emerald-600 font-bold">Open for Farmer Bookings</p>
        </div>

        <div className={`p-5 rounded-3xl border-2 shadow-rural space-y-1 ${
          unackAlerts.length > 0 ? 'bg-red-50 border-red-300' : 'bg-white border-gray-200'
        }`}>
          <span className="text-xs font-bold text-gray-500 uppercase">{t.operator.criticalAlerts}</span>
          <p className="text-2xl sm:text-3xl font-black text-red-600">{unackAlerts.length}</p>
          <Link to="/alerts" className="text-[11px] text-red-700 font-bold hover:underline block">
            Inspect Hazards →
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-gray-900">{t.operator.chambersTitle}</h2>
          <span className="text-xs font-bold text-gray-500">Auto-refresh active (3s intervals)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {chambers.map((chamber) => (
            <ChamberCard key={chamber.id} chamber={chamber as any} language={language} />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-gray-900">{t.operator.incomingReservationsTitle}</h2>
            <span className="bg-amber-400 text-gray-950 text-xs px-2.5 py-0.5 rounded-full font-black">
              {bookings.filter(b => b.status === 'pending' || b.status === 'Pending').length} Pending
            </span>
          </div>
          <span className="text-xs text-gray-500 font-bold">
            {isHi ? 'स्वीकृति देने पर किसान की स्क्रीन रीयलटाइम अपडेट होगी' : 'Accepting updates farmer view in real-time'}
          </span>
        </div>

        <PendingBookingsList
          bookings={bookings as any}
          onAccept={(id) => acceptBooking(id)}
          onReject={(id) => rejectBooking(id)}
          language={language}
        />
      </div>

      <TelemetryChart data={telemetryHistory} language={language} />
    </div>
  );
};