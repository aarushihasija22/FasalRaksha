import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useBackendData } from '../context/BackendDataContext';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import {
  Bell,
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  Clock,
  ShieldCheck
} from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { alerts, acknowledgeAlert } = useBackendData();
  const isHi = language === 'hi';

  const criticalAlerts = alerts.filter((a) => a.severity === 'Critical' || a.severity === 'critical');
  const highAlerts = alerts.filter((a) => a.severity === 'High' || a.severity === 'high');

  const sortedAlerts = [...alerts].sort((a, b) => {
    const aResolved = a.isAcknowledged || a.status === 'resolved' || a.status === 'acknowledged';
    const bResolved = b.isAcknowledged || b.status === 'resolved' || b.status === 'acknowledged';
    if (aResolved !== bResolved) return aResolved ? 1 : -1;
    return 0;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-red-100 text-red-900 px-3 py-1 rounded-full text-xs font-extrabold">
              <Bell className="w-3.5 h-3.5 text-red-700" />
              <span>{isHi ? 'कोल्ड स्टोरेज सुरक्षा अलर्ट' : 'Cold Chain Hazard Center'}</span>
            </span>
            <PrototypeBadge size="sm" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-950 mt-2">{t.alerts.title}</h1>
          <p className="text-sm text-gray-600 font-semibold mt-1">
            {t.alerts.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-red-50 p-4 rounded-2xl border-2 border-red-300 text-red-950 font-bold space-y-1">
          <span className="text-xs text-red-700 uppercase">{t.alerts.criticalCount}</span>
          <p className="text-3xl font-black text-red-600">{criticalAlerts.length}</p>
        </div>
        <div className="bg-amber-50 p-4 rounded-2xl border-2 border-amber-300 text-amber-950 font-bold space-y-1">
          <span className="text-xs text-amber-700 uppercase">{t.alerts.highCount}</span>
          <p className="text-3xl font-black text-amber-700">{highAlerts.length}</p>
        </div>
        <div className="bg-emerald-50 p-4 rounded-2xl border-2 border-emerald-300 text-emerald-950 font-bold space-y-1">
          <span className="text-xs text-emerald-700 uppercase">{isHi ? 'हल हो चुके' : 'Resolved'}</span>
          <p className="text-3xl font-black text-emerald-700">{alerts.filter(a => a.status === 'resolved' || a.isAcknowledged).length}</p>
        </div>
        <div className="bg-cream-50 p-4 rounded-2xl border-2 border-cream-300 text-gray-900 font-bold space-y-1">
          <span className="text-xs text-gray-500 uppercase">{isHi ? 'सक्रिय कक्ष' : 'Active Chambers'}</span>
          <p className="text-3xl font-black text-gray-900">3</p>
        </div>
      </div>

      <div className="space-y-4">
        {sortedAlerts.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border-2 border-gray-200 text-center shadow-rural">
            <ShieldCheck className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
            <p className="text-gray-700 font-extrabold text-base">{t.alerts.noAlerts}</p>
          </div>
        ) : (
          sortedAlerts.map((alert) => {
            const isCritical = alert.severity === 'Critical' || alert.severity === 'critical';
            const isHigh = alert.severity === 'High' || alert.severity === 'high';
            const isResolved = alert.isAcknowledged || alert.status === 'resolved';

            return (
              <div
                key={alert.id}
                className={`bg-white rounded-3xl p-6 sm:p-7 border-3 shadow-rural transition-all space-y-4 ${
                  isResolved
                    ? 'border-gray-200 opacity-75 bg-gray-50/70'
                    : isCritical
                    ? 'border-red-500 bg-red-50/30'
                    : isHigh
                    ? 'border-amber-400 bg-amber-50/20'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shrink-0 ${
                        isResolved
                          ? 'bg-gray-400'
                          : isCritical
                          ? 'bg-red-600 animate-pulse'
                          : 'bg-amber-500'
                      }`}
                    >
                      {isResolved ? <CheckCircle2 className="w-5 h-5" /> : isCritical ? <AlertOctagon className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-black px-2.5 py-0.5 rounded-full uppercase ${
                            isResolved
                              ? 'bg-gray-200 text-gray-700'
                              : isCritical
                              ? 'bg-red-600 text-white shadow-sm'
                              : 'bg-amber-400 text-gray-950 font-bold'
                          }`}
                        >
                          {alert.severity} Hazard
                        </span>
                        <span className="text-xs font-bold text-gray-500">
                          {alert.facilityName || 'GreenFresh Cold Store'} ({alert.chamberCode || alert.chamber_id})
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-gray-900 mt-1">{alert.title}</h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold text-gray-500 self-start sm:self-center">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{alert.timestamp || '8 mins ago'}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                  {alert.description}
                </p>

                <div className="p-4 bg-cream-100 rounded-2xl border border-cream-300 space-y-1">
                  <span className="text-[11px] font-black text-gray-500 uppercase tracking-wider block">
                    {t.alerts.actionRequired}
                  </span>
                  <p className="text-sm font-bold text-agri-950">
                    🛠️ {alert.recommended_action || alert.recommendedAction}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <PrototypeBadge size="sm" />

                  {isResolved ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{t.alerts.resolvedBadge}</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => acknowledgeAlert(alert.id)}
                      className="inline-flex items-center gap-2 bg-agri-800 hover:bg-agri-900 text-white font-extrabold text-xs sm:text-sm py-2.5 px-5 rounded-xl shadow active:scale-95 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{t.alerts.acknowledgeBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};