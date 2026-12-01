import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Warehouse, Sparkles } from 'lucide-react';

export const DemoAccountPicker: React.FC = () => {
  const { loginAsDemoFarmer, loginAsDemoOperator } = useAuth();
  const navigate = useNavigate();

  const handleSelectFarmer = () => {
    loginAsDemoFarmer();
    navigate('/farmer/dashboard');
  };

  const handleSelectOperator = () => {
    loginAsDemoOperator();
    navigate('/operator');
  };

  return (
    <div className="bg-cream-50 border-2 border-cream-300 rounded-3xl p-5 shadow-sm space-y-3">
      <div className="flex items-center gap-2 text-xs font-black text-gray-700 uppercase tracking-wider">
        <Sparkles className="w-4 h-4 text-amber-600" />
        <span>1-Click Demo Accounts</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleSelectFarmer}
          className="flex items-center gap-3 p-3 bg-white rounded-2xl border-2 border-emerald-200 hover:border-emerald-500 hover:shadow text-left transition active:scale-95"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <span className="text-xl">👩‍🌾</span>
          </div>
          <div>
            <p className="font-black text-sm text-gray-900">Sunita Devi</p>
            <p className="text-[11px] font-bold text-emerald-700">Farmer • Mobile Verified</p>
          </div>
        </button>

        <button
          type="button"
          onClick={handleSelectOperator}
          className="flex items-center gap-3 p-3 bg-white rounded-2xl border-2 border-tealAgri-200 hover:border-tealAgri-500 hover:shadow text-left transition active:scale-95"
        >
          <div className="w-10 h-10 rounded-xl bg-tealAgri-100 text-tealAgri-800 flex items-center justify-center shrink-0">
            <Warehouse className="w-5 h-5" />
          </div>
          <div>
            <p className="font-black text-sm text-gray-900">GreenFresh Operator</p>
            <p className="text-[11px] font-bold text-tealAgri-700">Operator • Verified Facility</p>
          </div>
        </button>
      </div>
    </div>
  );
};