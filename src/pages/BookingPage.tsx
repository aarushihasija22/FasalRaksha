import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useBackendData } from '../context/BackendDataContext';
import { useOffline } from '../context/OfflineContext';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import {
  Warehouse,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  ArrowRight,
  WifiOff,
  AlertCircle
} from 'lucide-react';
import { Booking } from '../types';

export const BookingPage: React.FC = () => {
  const { storageId } = useParams<{ storageId: string }>();
  const { t, language } = useLanguage();
  const { facilities, createBooking } = useBackendData();
  const { isOffline, addToOfflineQueue } = useOffline();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const facility = facilities.find((f) => f.id === storageId) || facilities[0];

  const [quantityKg, setQuantityKg] = useState<number>(60);
  const [durationDays, setDurationDays] = useState<number>(2);
  const [arrivalTime, setArrivalTime] = useState<string>('Today, 6:00 PM');
  const [submittedBooking, setSubmittedBooking] = useState<Booking | null>(null);

  const rate = facility.price_per_kg_day ?? facility.pricePerKgPerDay ?? 1.50;
  const distance = facility.distance_km ?? facility.distanceKm ?? 8.0;
  const availCap = facility.available_capacity_kg ?? facility.availableCapacityKg ?? 180;
  const totalCost = quantityKg * durationDays * rate;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const created = createBooking({
      facilityId: facility.id,
      quantityKg,
      days: durationDays,
      arrivalTime,
      batchId: '20000000-0000-0000-0000-000000000001'
    });

    if (isOffline) {
      addToOfflineQueue(created);
    }

    setSubmittedBooking(created);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12 pt-2">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-agri-100 text-agri-900 px-4 py-1 rounded-full text-xs font-extrabold">
          <Warehouse className="w-4 h-4 text-agri-700" />
          <span>{isHi ? 'शीतगृह आरक्षण' : 'Storage Reservation'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">{t.booking.title}</h1>
        <p className="text-sm text-gray-600 font-semibold max-w-lg mx-auto">
          {t.booking.subtitle}
        </p>
      </div>

      {submittedBooking ? (
        <div className="bg-white rounded-3xl p-8 sm:p-10 border-3 border-emerald-500 shadow-rural-lg text-center space-y-6 animate-fadeIn">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-950">{t.booking.successTitle}</h2>
            <p className="text-sm text-gray-600 font-medium">{t.booking.successNotice}</p>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-5 border-2 border-emerald-300 max-w-md mx-auto space-y-2">
            <span className="text-xs font-black text-emerald-900 uppercase tracking-wider">{t.booking.bookingIdLabel}</span>
            <p className="text-4xl font-black text-emerald-800 tracking-widest">{submittedBooking.booking_code || submittedBooking.bookingCode}</p>
            <p className="text-[11px] text-emerald-700 font-bold">
              {isHi ? 'शीतगृह ऑपरेटर को प्रवेश द्वार पर यह कोड दिखाएं।' : 'Show this reference code at the storage entrance.'}
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/my-batches"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-agri-800 hover:bg-agri-900 text-white font-extrabold text-sm py-3 px-6 rounded-xl shadow active:scale-95 transition"
            >
              <span>{t.booking.viewBatchesBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-gray-200 shadow-rural space-y-6">
          <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200 space-y-2">
            <span className="text-xs font-bold text-gray-500 uppercase">{t.booking.facility}</span>
            <h3 className="text-xl font-black text-gray-900">{facility.name}</h3>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-gray-600">
              <span className="flex items-center gap-1 text-saffron-600">
                <MapPin className="w-3.5 h-3.5" />
                <span>{distance} km away</span>
              </span>
              <span>•</span>
              <span className="text-emerald-700">{availCap} kg space available</span>
              <span>•</span>
              <span>₹{Number(rate).toFixed(2)}/kg/day</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.booking.cropQuantity}</label>
              <input
                type="number"
                min="1"
                max={availCap}
                required
                value={quantityKg}
                onChange={(e) => setQuantityKg(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 font-bold text-gray-900 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.booking.duration}</label>
              <input
                type="number"
                min="1"
                max="90"
                required
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 font-bold text-gray-900 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.booking.arrivalTime}</label>
            <input
              type="text"
              required
              value={arrivalTime}
              onChange={(e) => setArrivalTime(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-agri-600 font-bold text-gray-900 text-sm outline-none"
            />
          </div>

          <div className="p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 font-bold uppercase">{t.booking.costSummary}</span>
              <p className="text-2xl font-black text-emerald-800">₹{totalCost.toFixed(2)}</p>
            </div>
            <span className="text-xs text-emerald-700 font-bold">Pay upon arrival at cold storage</span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white font-extrabold text-base py-4 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <span>{t.booking.confirmBtn}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      )}
    </div>
  );
};