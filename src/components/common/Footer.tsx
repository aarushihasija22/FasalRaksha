import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PrototypeBadge } from './PrototypeBadge';
import { Sprout, Phone, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-agri-950 text-agri-200 pt-12 pb-8 border-t border-agri-900 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-agri-800/80">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl p-2 flex items-center justify-center">
                <Sprout className="w-full h-full text-agri-800" />
              </div>
              <span className="font-extrabold text-2xl text-white">FasalRaksha (फसल रक्षा)</span>
            </div>
            <p className="text-agri-300 text-sm leading-relaxed max-w-md">
              {t.corePromise}
            </p>
            <div className="pt-2">
              <PrototypeBadge />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide uppercase text-xs text-agri-400">
              Quick Portals
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li><Link to="/onboarding" className="hover:text-white transition">Farmer Onboarding</Link></li>
              <li><Link to="/scan" className="hover:text-white transition">Scan Crop & Vision Check</Link></li>
              <li><Link to="/storage" className="hover:text-white transition">Nearby Cold Storage Finder</Link></li>
              <li><Link to="/my-batches" className="hover:text-white transition">My Crop Batches</Link></li>
              <li><Link to="/operator" className="hover:text-white transition">Operator Control Room</Link></li>
              <li><Link to="/alerts" className="hover:text-white transition">Chamber Telemetry Alerts</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-xs text-agri-400">
              Farmer Support & Trust
            </h4>
            <div className="bg-agri-900/80 p-3.5 rounded-xl border border-agri-800 space-y-2">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Phone className="w-4 h-4 text-saffron-500" />
                <span>Kisan Helpline: 1800-180-1551</span>
              </div>
              <p className="text-xs text-agri-300">
                Toll-free agricultural extension assistance across Bihar & all Indian States.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-agri-400">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Smart India Hackathon Edition</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-agri-400">
          <p>© 2026 FasalRaksha. Built with ❤️ for India’s Small and Marginal Farmers.</p>
          <div className="flex items-center gap-4">
            <span>PostgreSQL & Supabase Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
};