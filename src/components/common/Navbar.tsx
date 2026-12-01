import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useBackendData } from '../../context/BackendDataContext';
import { VerificationBadge } from '../verification/VerificationBadge';
import {
  Sprout,
  Scan,
  Warehouse,
  History,
  LayoutDashboard,
  Bell,
  Globe,
  Menu,
  X,
  Database,
  User,
  LogOut,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { isLiveSupabase } from '../../lib/supabase';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { user, role, isAuthenticated, logout } = useAuth();
  const { alerts, bookings } = useBackendData();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const pendingBookingsCount = bookings.filter(b => b.status === 'pending').length;
  const unackAlertsCount = alerts.filter(a => a.status === 'active').length;

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/welcome');
  };

  // Role-specific navigation links
  const isFarmer = role === 'farmer';
  const isOperator = role === 'operator';

  return (
    <header className="bg-agri-900 text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to={isAuthenticated ? (isFarmer ? '/farmer/dashboard' : '/operator') : '/welcome'} className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl p-2 shadow-inner flex items-center justify-center group-hover:scale-105 transition transform">
              <Sprout className="w-full h-full text-agri-800" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white font-sans">
                  FasalRaksha
                </span>
                <span className="text-xs bg-saffron-500 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  फसल रक्षा
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-agri-200 font-medium">
                <span>Post-Harvest Protection</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-emerald-300 font-bold">
                  <Database className="w-3 h-3" />
                  <span>{isLiveSupabase ? 'Supabase Live' : 'Supabase Ready'}</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/welcome"
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                    location.pathname === '/welcome' ? 'bg-agri-800 text-white' : 'text-agri-100 hover:bg-agri-800/60'
                  }`}
                >
                  {language === 'hi' ? 'भूमिका चुनें' : 'Choose Role'}
                </Link>
                <Link
                  to="/farmer/login"
                  className="px-4 py-2 rounded-xl text-sm font-bold text-agri-100 hover:bg-agri-800/60"
                >
                  {language === 'hi' ? 'किसान लॉगिन' : 'Farmer Login'}
                </Link>
                <Link
                  to="/operator/login"
                  className="px-4 py-2 rounded-xl text-sm font-bold text-agri-100 hover:bg-agri-800/60"
                >
                  {language === 'hi' ? 'ऑपरेटर लॉगिन' : 'Operator Login'}
                </Link>
              </>
            ) : isFarmer ? (
              <>
                <Link
                  to="/farmer/dashboard"
                  className={`px-3 py-2 rounded-xl text-sm font-bold transition ${
                    location.pathname === '/farmer/dashboard' ? 'bg-agri-800 text-white shadow-sm' : 'text-agri-100 hover:bg-agri-800/60'
                  }`}
                >
                  {language === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}
                </Link>
                <Link
                  to="/scan"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-black bg-saffron-500 hover:bg-saffron-600 text-white shadow-md transition"
                >
                  <Scan className="w-4 h-4" />
                  <span>{language === 'hi' ? 'फसल जांचें' : 'Check Crop'}</span>
                </Link>
                <Link
                  to="/storage"
                  className={`flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-bold transition ${
                    location.pathname === '/storage' ? 'bg-agri-800 text-white' : 'text-agri-100 hover:bg-agri-800/60'
                  }`}
                >
                  <Warehouse className="w-4 h-4" />
                  <span>{language === 'hi' ? 'शीतगृह' : 'Find Storage'}</span>
                </Link>
                <Link
                  to="/my-batches"
                  className={`flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-bold transition ${
                    location.pathname === '/my-batches' ? 'bg-agri-800 text-white' : 'text-agri-100 hover:bg-agri-800/60'
                  }`}
                >
                  <History className="w-4 h-4" />
                  <span>{language === 'hi' ? 'मेरी फसलें' : 'My Batches'}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/operator"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition ${
                    location.pathname === '/operator' ? 'bg-agri-800 text-white shadow-sm' : 'text-agri-100 hover:bg-agri-800/60'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>{language === 'hi' ? 'कंट्रोल रूम' : 'Control Room'}</span>
                  {pendingBookingsCount > 0 && (
                    <span className="bg-amber-400 text-gray-950 text-xs px-1.5 py-0.2 rounded-full font-black ml-1 animate-pulse">
                      {pendingBookingsCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/alerts"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition ${
                    location.pathname === '/alerts' ? 'bg-agri-800 text-white shadow-sm' : 'text-agri-100 hover:bg-agri-800/60'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  <span>{language === 'hi' ? 'टेलीमेट्री अलर्ट' : 'Telemetry Alerts'}</span>
                  {unackAlertsCount > 0 && (
                    <span className="bg-red-500 text-white text-xs px-1.5 py-0.2 rounded-full font-black ml-1">
                      {unackAlertsCount}
                    </span>
                  )}
                </Link>
              </>
            )}
          </nav>

          {/* Right Tools (Language Toggle + User Dropdown) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 bg-agri-800 hover:bg-agri-700 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-bold border border-agri-600 shadow-sm transition active:scale-95"
            >
              <Globe className="w-4 h-4 text-saffron-500" />
              <span>{language === 'hi' ? 'English' : 'हिंदी'}</span>
            </button>

            {/* Authenticated User Pill / Dropdown */}
            {isAuthenticated && user && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 bg-agri-800 hover:bg-agri-700 px-3 py-1.5 sm:py-2 rounded-xl border border-agri-600 text-left transition"
                >
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center font-bold text-xs">
                    {isFarmer ? '👩‍🌾' : '🏢'}
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-xs font-black leading-tight text-white truncate max-w-[110px]">
                      {user.full_name?.split(' ')[0] || user.name?.split(' ')[0]}
                    </p>
                    <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block">
                      {role}
                    </span>
                  </div>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border-2 border-gray-200 py-3 text-gray-900 z-50 animate-fadeIn">
                    <div className="px-4 py-2 border-b border-gray-100 space-y-1">
                      <p className="font-black text-sm text-gray-900">{user.full_name || user.name}</p>
                      <p className="text-xs font-semibold text-gray-500">{user.mobile_number || user.phone || user.email}</p>
                      <div className="pt-1">
                        <VerificationBadge type={isFarmer ? 'farmer' : 'operator'} status={(user as any).verification_status} size="sm" />
                      </div>
                    </div>

                    <div className="py-1 text-xs font-bold text-gray-700">
                      <Link
                        to="/verification-status"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 transition"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>{language === 'hi' ? 'सत्यापन स्थिति देखें' : 'Verification Status'}</span>
                      </Link>
                      <Link
                        to="/privacy-and-consent"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 transition"
                      >
                        <FileText className="w-4 h-4 text-tealAgri-600" />
                        <span>{language === 'hi' ? 'डेटा गोपनीयता व नियंत्रण' : 'Privacy & Data Controls'}</span>
                      </Link>
                    </div>

                    <div className="pt-1 border-t border-gray-100">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs font-black text-red-600 hover:bg-red-50 transition"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{language === 'hi' ? 'लॉगआउट करें' : 'Log Out'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-agri-800 hover:bg-agri-700 text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-agri-950 border-t border-agri-800 px-4 pt-3 pb-6 space-y-2">
          {!isAuthenticated ? (
            <>
              <Link to="/welcome" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'भूमिका चुनें' : 'Choose Role'}
              </Link>
              <Link to="/farmer/login" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'किसान लॉगिन' : 'Farmer Login'}
              </Link>
              <Link to="/operator/login" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'ऑपरेटर लॉगिन' : 'Operator Login'}
              </Link>
            </>
          ) : isFarmer ? (
            <>
              <Link to="/farmer/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}
              </Link>
              <Link to="/scan" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-black bg-saffron-500 text-white">
                {language === 'hi' ? 'फसल जांचें' : 'Check Crop'}
              </Link>
              <Link to="/storage" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'शीतगृह खोजें' : 'Find Storage'}
              </Link>
              <Link to="/my-batches" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'मेरी फसलें' : 'My Batches'}
              </Link>
            </>
          ) : (
            <>
              <Link to="/operator" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'कंट्रोल रूम' : 'Control Room'}
              </Link>
              <Link to="/alerts" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-white hover:bg-agri-900">
                {language === 'hi' ? 'टेलीमेट्री अलर्ट' : 'Telemetry Alerts'}
              </Link>
            </>
          )}

          <div className="pt-2 border-t border-agri-800">
            <Link to="/privacy-and-consent" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 text-xs font-bold text-agri-300">
              {language === 'hi' ? 'डेटा गोपनीयता व नियंत्रण' : 'Privacy & Data Controls'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};