import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useBackendData } from '../context/BackendDataContext';
import { VerificationBadge } from '../components/verification/VerificationBadge';
import {
  Scan,
  Warehouse,
  History,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertCircle,
  FileText,
  Clock,
  CheckCircle2
} from 'lucide-react';

export const FarmerDashboardPage: React.FC = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { batches, bookings } = useBackendData();
  const isHi = language === 'hi';

  const farmerName = user?.full_name || user?.name || 'Sunita Devi (सुनीता देवी)';
  const vStatus = (user as any)?.verification_status || 'mobile_verified';

  // Profile completion calculation
  const hasOptional = Boolean((user as any)?.farm_size && (user as any)?.soil_type);
  const completionPercent = hasOptional ? 100 : 75;

  const activeBatches = batches.filter(b => b.farmer_id === user?.id || b.farmerId === user?.id || b.isDemo);
  const activeBookings = bookings.filter(bk => bk.farmer_id === user?.id || bk.farmerId === user?.id || bk.booking_code === 'GF-1042');

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16 pt-2">
      {/* Top Greeting Card */}
      <div className="bg-gradient-to-r from-emerald-800 via-agri-900 to-agri-950 text-white rounded-3xl p-6 sm:p-10 shadow-rural border-2 border-emerald-700 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <VerificationBadge type="farmer" status={vStatus} />
              <span className="bg-white/15 backdrop-blur-md text-xs font-extrabold px-3 py-1 rounded-full text-emerald-200 border border-white/20">
                📍 {user?.village || 'Rampur'}, {user?.district || 'Samastipur'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              {isHi ? `नमस्ते, ${farmerName.split(' (')[0]}` : `Namaste, ${farmerName.split(' (')[0]}`}
            </h1>

            <p className="text-xs sm:text-sm font-semibold text-emerald-100 max-w-xl">
              {isHi
                ? 'आपकी फसल का मूल्य सुरक्षित करने के लिए फसल रक्षा पूरी तरह तैयार है।'
                : 'FasalRaksha is ready to assess crop risk and coordinate immediate storage.'}
            </p>
          </div>

          {/* Profile Completion Bar */}
          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/20 text-center space-y-2 min-w-[200px]">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-200">
              <span>{isHi ? 'प्रोफाइल पूर्णता' : 'Profile Completion'}</span>
              <span className="font-black text-white">{completionPercent}%</span>
            </div>
            <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <span className="text-[11px] font-bold text-amber-300 block">
              {completionPercent === 100
                ? (isHi ? '✓ संपूर्ण प्रोफाइल पूर्ण' : '✓ Profile 100% Complete')
                : (isHi ? 'वैकल्पिक विवरण जोड़ें (+25%)' : 'Add optional farm info')}
            </span>
          </div>
        </div>
      </div>

      {/* Primary Action Hero Button */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/scan"
          className="flex items-center justify-between p-6 bg-gradient-to-br from-saffron-500 to-saffron-600 hover:from-saffron-600 hover:to-saffron-700 text-white rounded-3xl shadow-xl shadow-saffron-500/20 active:scale-98 transition group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Scan className="w-8 h-8 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xs font-black uppercase text-amber-100">Step 01</span>
              <h3 className="text-xl font-black text-white">
                {isHi ? 'नई फसल की जांच करें' : 'Check a New Crop Batch'}
              </h3>
              <p className="text-xs text-amber-100 mt-0.5">
                {isHi ? 'फोटो लें व सुरक्षित समय जानें' : 'Scan harvest & know safe selling window'}
              </p>
            </div>
          </div>
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition" />
        </Link>

        <Link
          to="/storage"
          className="flex items-center justify-between p-6 bg-white hover:bg-agri-50 rounded-3xl border-2 border-agri-300 shadow-rural active:scale-98 transition group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-agri-100 text-agri-800 flex items-center justify-center">
              <Warehouse className="w-8 h-8 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-xs font-black uppercase text-agri-700">Cold Storage</span>
              <h3 className="text-xl font-black text-gray-900">
                {isHi ? 'नजदीकी शीतगृह खोजें' : 'Find Nearby Cold Storage'}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {isHi ? 'लाइव क्षमता व सीधे बुकिंग' : 'Compare live capacity & rates'}
              </p>
            </div>
          </div>
          <ArrowRight className="w-6 h-6 text-agri-700 group-hover:translate-x-1 transition" />
        </Link>
      </div>

      {/* Missing Farm Profile Card if incomplete */}
      {!hasOptional && (
        <div className="bg-amber-50 rounded-3xl p-5 border-2 border-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black text-amber-950">
                {isHi ? 'खेत का विवरण पूरा करें (+25%)' : 'Complete Your Farm Profile (+25%)'}
              </h4>
              <p className="text-xs text-amber-800 mt-0.5">
                {isHi ? 'खेत का आकार और मिट्टी का प्रकार जोड़ने से सिफारिशें और सटीक होंगी।' : 'Add farm size and soil type for enhanced crop recommendations.'}
              </p>
            </div>
          </div>
          <Link
            to="/farmer/onboarding"
            className="shrink-0 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow active:scale-95 transition"
          >
            {isHi ? 'विवरण भरें' : 'Complete Profile'}
          </Link>
        </div>
      )}

      {/* Grid: My Batches & My Bookings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Batches Box */}
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-700" />
              <h3 className="text-lg font-black text-gray-900">{isHi ? 'मेरी फसल खेप' : 'My Crop Batches'}</h3>
            </div>
            <Link to="/my-batches" className="text-xs font-bold text-emerald-700 hover:underline">
              {isHi ? 'सभी देखें →' : 'View All →'}
            </Link>
          </div>

          <div className="space-y-3">
            {activeBatches.slice(0, 2).map((b) => (
              <Link
                key={b.id}
                to={`/result/${b.id}`}
                className="block p-4 rounded-2xl bg-cream-50 hover:bg-cream-100 border border-cream-200 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-gray-900">{b.crop_type || b.cropType} ({b.quantity_kg || b.quantityKg} kg)</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800">
                    24–36h Safe
                  </span>
                </div>
                <p className="text-xs text-gray-500 font-semibold mt-1">
                  {b.notes || 'Assessed for spoilage risk'}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Bookings Box */}
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Warehouse className="w-5 h-5 text-tealAgri-700" />
              <h3 className="text-lg font-black text-gray-900">{isHi ? 'शीतगृह आरक्षण' : 'My Storage Bookings'}</h3>
            </div>
            <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
              {activeBookings.length} Active
            </span>
          </div>

          <div className="space-y-3">
            {activeBookings.map((bk) => (
              <div key={bk.id} className="p-4 rounded-2xl bg-tealAgri-50/50 border border-tealAgri-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-sm text-gray-900">GreenFresh Cold Store</span>
                  <span className="font-mono text-xs font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-lg">
                    #{bk.booking_code || bk.bookingCode}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-600 font-semibold">
                  <span>{bk.quantity_kg || bk.quantityKg} kg Tomato ({bk.days || bk.durationDays} Days)</span>
                  <span className="text-emerald-700 font-black">
                    {bk.status === 'confirmed' ? '✓ Confirmed' : '⏳ Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Privacy & Trust Footer Link */}
      <div className="p-4 bg-cream-50 rounded-2xl border border-cream-300 flex items-center justify-between text-xs font-bold text-gray-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>{isHi ? 'आपका डेटा केवल आपके लिए सुरक्षित है।' : 'Your data is encrypted & private.'}</span>
        </div>
        <Link to="/privacy-and-consent" className="text-emerald-800 hover:underline flex items-center gap-1">
          <FileText className="w-3.5 h-3.5" />
          <span>{isHi ? 'गोपनीयता व डेटा नियंत्रण →' : 'Privacy & Data Controls →'}</span>
        </Link>
      </div>
    </div>
  );
};