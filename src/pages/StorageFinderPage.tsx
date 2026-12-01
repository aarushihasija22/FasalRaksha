import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useBackendData } from '../context/BackendDataContext';
import { useOffline } from '../context/OfflineContext';
import { ColdStorageMap } from '../components/maps/ColdStorageMap';
import { StorageRecommendationCard } from '../components/farmer/StorageRecommendationCard';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import {
  Warehouse,
  Map as MapIcon,
  List,
  ShieldCheck,
  Clock,
  MapPin,
  ArrowRight,
  WifiOff
} from 'lucide-react';

export const StorageFinderPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { facilities } = useBackendData();
  const { isOffline } = useOffline();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>(facilities[0]?.id || 'facility-greenfresh');

  const recommendedFacility = facilities.find((f) => f.isRecommended) || facilities[0];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 pt-2">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-agri-100 text-agri-900 px-3 py-1 rounded-full text-xs font-extrabold">
              <Warehouse className="w-3.5 h-3.5 text-agri-700" />
              <span>{isHi ? 'शीतगृह चयन व आरक्षण' : 'Nearby Cold Storage Finder'}</span>
            </span>
            <PrototypeBadge size="sm" />
            {isOffline && (
              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full text-xs font-bold border border-amber-300">
                <WifiOff className="w-3 h-3" />
                <span>{t.lastKnownAvailability}</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-gray-950 mt-2">{t.storage.title}</h1>
          <p className="text-sm text-gray-600 font-semibold mt-1">
            {t.storage.subtitle}
          </p>
        </div>

        {/* Map / List View Toggle Switch */}
        <div className="flex items-center bg-gray-200/80 p-1 rounded-2xl border border-gray-300 self-start">
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
              viewMode === 'map' ? 'bg-white text-agri-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <MapIcon className="w-4 h-4" />
            <span>{t.storage.mapView}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
              viewMode === 'list' ? 'bg-white text-agri-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <List className="w-4 h-4" />
            <span>{t.storage.listView}</span>
          </button>
        </div>
      </div>

      {/* Recommended Hero Facility Card */}
      {recommendedFacility && (
        <StorageRecommendationCard facility={recommendedFacility} language={language} />
      )}

      {/* Interactive Map View */}
      {viewMode === 'map' && (
        <ColdStorageMap
          facilities={facilities}
          selectedFacilityId={selectedFacilityId}
          onSelectFacility={(id) => {
            setSelectedFacilityId(id);
            navigate(`/booking/${id}`);
          }}
          language={language}
        />
      )}

      {/* Facilities List View */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-gray-900">
          {isHi ? 'सभी उपलब्ध शीतगृह (समस्तीपुर क्षेत्र)' : 'All Storage Facilities (Samastipur District)'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {facilities.map((fac) => {
            const isFull = (fac.status === 'Full' || fac.status === 'full');
            const isFillingFast = (fac.status === 'Filling Fast' || fac.status === 'filling_fast');
            const distance = fac.distance_km ?? fac.distanceKm ?? 8.0;
            const availCap = fac.available_capacity_kg ?? fac.availableCapacityKg ?? 0;
            const rate = fac.price_per_kg_day ?? fac.pricePerKgPerDay ?? 1.50;
            const vType = fac.verificationType || (fac.update_source === 'sensor_verified' ? 'Sensor verified' : 'Operator updated');
            const updatedTime = fac.last_updated_at ?? fac.lastUpdatedTime ?? '4 mins ago';

            return (
              <div
                key={fac.id}
                className={`bg-white rounded-3xl p-6 border-3 shadow-rural hover:shadow-rural-lg transition-all flex flex-col justify-between ${
                  fac.isRecommended
                    ? 'border-agri-600 ring-2 ring-agri-600/20'
                    : isFull
                    ? 'border-gray-200 opacity-80'
                    : 'border-gray-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-black px-3 py-1 rounded-full uppercase ${
                        isFull
                          ? 'bg-red-100 text-red-800'
                          : isFillingFast
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {fac.status}
                    </span>

                    <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-agri-600" />
                      <span>{vType}</span>
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-gray-900 leading-snug">{fac.name}</h4>

                  <div className="flex items-center gap-2 text-xs font-bold text-gray-500 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-saffron-500" />
                    <span>{distance} km {isHi ? 'दूरी' : 'away'}</span>
                    <span>•</span>
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{isOffline ? t.lastKnownAvailability : updatedTime}</span>
                  </div>

                  <div className="my-4 p-3.5 bg-cream-50 rounded-2xl border border-cream-200 space-y-2 text-xs font-bold">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">{t.storage.availableCapacity}:</span>
                      <span className={availCap > 0 ? 'text-emerald-700 font-extrabold text-sm' : 'text-red-600'}>
                        {availCap} kg
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">{t.storage.rate}:</span>
                      <span className="text-gray-900 font-black text-sm">₹{Number(rate).toFixed(2)}/kg</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  {isFull ? (
                    <button
                      disabled
                      className="w-full py-3 rounded-xl bg-gray-200 text-gray-500 font-bold text-xs cursor-not-allowed"
                    >
                      {isHi ? 'क्षमता पूर्ण' : 'Fully Booked'}
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate(`/booking/${fac.id}`)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-agri-800 hover:bg-agri-900 text-white font-extrabold text-xs py-3 px-4 rounded-xl shadow active:scale-95 transition"
                    >
                      <span>{t.storage.bookNowBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};