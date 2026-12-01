import React from 'react';
import { StorageFacility } from '../../types';
import { Star, ShieldCheck, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface StorageRecommendationCardProps {
  facility: StorageFacility;
  language: 'hi' | 'en';
}

export const StorageRecommendationCard: React.FC<StorageRecommendationCardProps> = ({ facility, language }) => {
  const isHi = language === 'hi';

  const rate = facility.price_per_kg_day ?? facility.pricePerKgPerDay ?? 1.50;
  const distance = facility.distance_km ?? facility.distanceKm ?? 8.0;
  const vType = facility.verificationType || (facility.update_source === 'sensor_verified' ? 'Sensor verified' : 'Operator updated');
  const updatedTime = facility.last_updated_at ?? facility.lastUpdatedTime ?? '4 mins ago';

  return (
    <div className="bg-gradient-to-br from-agri-900 to-tealAgri-800 text-white rounded-3xl p-6 sm:p-8 shadow-rural-lg border-2 border-agri-500 relative overflow-hidden my-6">
      <div className="absolute top-0 right-0 w-64 h-64 bg-agri-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-saffron-500 text-white px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{isHi ? 'आपकी फसल के लिए सर्वोत्तम विकल्प' : 'Best option for your crop'}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            {facility.name}
          </h3>

          <p className="text-agri-100 text-sm sm:text-base max-w-xl font-medium leading-relaxed">
            {facility.recommendedReason || (isHi
              ? 'उपलब्ध 180 किग्रा स्थान आपकी 60 किग्रा आवश्यकता से मेल खाता है और आपकी फसल 24-36 घंटों के लिए सुरक्षित रहेगी।'
              : 'Available space matches your quantity and your crop is safe for 24–36 hours.')}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-agri-200">
            <span className="flex items-center gap-1.5 bg-agri-800/80 px-3 py-1.5 rounded-xl border border-agri-700">
              <MapPin className="w-4 h-4 text-saffron-400" />
              <span>{distance} km away</span>
            </span>
            <span className="flex items-center gap-1.5 bg-agri-800/80 px-3 py-1.5 rounded-xl border border-agri-700">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{vType}</span>
            </span>
            <span className="flex items-center gap-1.5 bg-agri-800/80 px-3 py-1.5 rounded-xl border border-agri-700">
              <Clock className="w-4 h-4 text-amber-300" />
              <span>Updated {updatedTime}</span>
            </span>
          </div>
        </div>

        <div className="shrink-0 flex flex-col items-start md:items-end gap-3">
          <div className="text-left md:text-right">
            <p className="text-xs text-agri-200 font-bold">{isHi ? 'दैनिक किराया' : 'Storage Rate'}</p>
            <p className="text-2xl sm:text-3xl font-black text-amber-300">
              ₹{Number(rate).toFixed(2)}{' '}
              <span className="text-xs font-medium text-white">{isHi ? '/ किग्रा / दिन' : '/ kg / day'}</span>
            </p>
          </div>

          <Link
            to={`/booking/${facility.id}`}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white font-extrabold text-sm py-3 px-6 rounded-2xl shadow-lg active:scale-95 transition"
          >
            <span>{isHi ? 'जगह आरक्षित करें' : 'Reserve Space'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};