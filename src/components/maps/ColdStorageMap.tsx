import React from 'react';
import { StorageFacility } from '../../types';
import { Warehouse, MapPin, CheckCircle2, ShieldCheck, Clock, ArrowRight } from 'lucide-react';

interface ColdStorageMapProps {
  facilities: StorageFacility[];
  selectedFacilityId?: string;
  onSelectFacility: (id: string) => void;
  language: 'hi' | 'en';
}

export const ColdStorageMap: React.FC<ColdStorageMapProps> = ({
  facilities,
  selectedFacilityId,
  onSelectFacility,
  language
}) => {
  const isHi = language === 'hi';

  return (
    <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural space-y-6">
      {/* Map visual canvas simulation */}
      <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-gradient-to-br from-cream-200 via-emerald-50/50 to-cream-100 border-2 border-cream-300 overflow-hidden shadow-inner flex items-center justify-center">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#15803D_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Farmer Location Pin */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center group">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-amber-500 text-white p-2.5 shadow-xl flex items-center justify-center animate-bounce">
              <span className="text-xl">👩‍🌾</span>
            </div>
            <div className="absolute -inset-1 rounded-full bg-amber-400 opacity-40 animate-ping" />
          </div>
          <span className="mt-1.5 bg-gray-900 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow">
            {isHi ? 'आप (रामपुर गांव)' : 'You (Rampur Village)'}
          </span>
        </div>

        {/* Facility Pins */}
        {facilities.map((fac, idx) => {
          const isSelected = fac.id === selectedFacilityId;
          const isFull = (fac.status === 'Full' || fac.status === 'full');
          const distance = fac.distance_km ?? fac.distanceKm ?? 8.0;

          // Deterministic positions on map
          const positions = [
            'top-1/3 left-2/3',
            'top-2/3 left-3/4',
            'top-1/4 left-4/5'
          ];
          const posClass = positions[idx % positions.length];

          return (
            <div
              key={fac.id}
              onClick={() => onSelectFacility(fac.id)}
              className={`absolute ${posClass} -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer transition transform hover:scale-110`}
            >
              <div className="relative flex flex-col items-center">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg transition ${
                    isSelected
                      ? 'bg-agri-800 text-white ring-4 ring-agri-400'
                      : isFull
                      ? 'bg-gray-400 text-white'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  <Warehouse className="w-5 h-5" />
                </div>
                <div className="mt-1 bg-white/95 px-2 py-0.5 rounded-lg shadow-sm border border-gray-200 text-center">
                  <p className="text-[10px] font-extrabold text-gray-900 truncate max-w-[100px]">{fac.name.split(' (')[0]}</p>
                  <p className="text-[9px] font-bold text-agri-700">{distance} km</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected facility quick preview bar */}
      <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-bold">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-saffron-500" />
          <span className="text-gray-700">
            {isHi ? 'मानचित्र पर किसी भी शीतगृह पर क्लिक करके सीधा आरक्षण करें।' : 'Click any cold storage marker on the map to reserve space.'}
          </span>
        </div>
      </div>
    </div>
  );
};