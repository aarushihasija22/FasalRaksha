import React from 'react';
import { Booking } from '../../types/database.types';
import { CheckCircle2, Clock, MapPin, Phone, Check } from 'lucide-react';

interface PendingBookingsListProps {
  bookings: Booking[];
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  language: 'hi' | 'en';
}

export const PendingBookingsList: React.FC<PendingBookingsListProps> = ({
  bookings,
  onAccept,
  onReject,
  language
}) => {
  const isHi = language === 'hi';

  if (bookings.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 border-2 border-gray-200 text-center shadow-rural">
        <p className="text-gray-500 font-bold text-sm">
          {isHi ? 'कोई नया आरक्षण अनुरोध लंबित नहीं है।' : 'No pending reservations at this moment.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((b) => {
        const isPending = b.status === 'pending';
        const isConfirmed = b.status === 'confirmed';

        return (
          <div
            key={b.id}
            className={`bg-white rounded-3xl p-6 border-3 shadow-rural transition-all ${
              isConfirmed
                ? 'border-emerald-500 bg-emerald-50/40'
                : isPending
                ? 'border-amber-400 ring-2 ring-amber-400/20'
                : 'border-gray-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center border border-amber-300">
                  TOM
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-lg font-extrabold text-gray-900">Sunita Devi</h4>
                    <span className="text-xs font-mono font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-lg border border-gray-300">
                      #{b.booking_code}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 font-semibold mt-0.5">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>Rampur, Samastipur</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      <span>+91 98765 43210</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Pill */}
              <div>
                {isConfirmed ? (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>{isHi ? 'स्वीकृत (Confirmed)' : 'Confirmed'}</span>
                  </span>
                ) : isPending ? (
                  <span className="inline-flex items-center gap-1.5 bg-amber-400 text-gray-950 text-xs font-black px-3.5 py-1.5 rounded-full animate-pulse shadow">
                    <Clock className="w-4 h-4" />
                    <span>{isHi ? 'स्वीकृति लंबित (Pending)' : 'Pending Approval'}</span>
                  </span>
                ) : (
                  <span className="bg-gray-200 text-gray-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {b.status}
                  </span>
                )}
              </div>
            </div>

            {/* Reservation details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 p-4 bg-cream-50 rounded-2xl border border-cream-200 text-xs font-bold text-gray-700">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Crop & Quantity</span>
                <span className="text-sm font-black text-gray-900">{b.quantity_kg} kg Tomato</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Duration</span>
                <span className="text-sm font-black text-gray-900">{b.days} Days</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Arrival Time</span>
                <span className="text-sm font-black text-gray-900">{b.arrival_time}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Total Estimated Rent</span>
                <span className="text-sm font-black text-emerald-700">₹{b.estimated_cost_inr}</span>
              </div>
            </div>

            {/* Actions for Pending */}
            {isPending && (
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => onReject(b.id)}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold text-xs active:scale-95 transition"
                >
                  {isHi ? 'अस्वीकार करें' : 'Reject'}
                </button>
                <button
                  onClick={() => onAccept(b.id)}
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md active:scale-95 transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isHi ? 'आरक्षण स्वीकार करें (Accept)' : 'Accept Reservation'}</span>
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};