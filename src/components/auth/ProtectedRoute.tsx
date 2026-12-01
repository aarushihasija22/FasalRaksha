import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ProfileRole } from '../../types';
import { Lock, ArrowRight } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ProfileRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles
}) => {
  const { user, isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/welcome" state={{ from: location }} replace />;
  }

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white rounded-3xl p-8 border-3 border-red-300 shadow-rural text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-gray-900">Access Restricted</h2>
          <p className="text-sm font-semibold text-gray-600">
            This portal is restricted to {allowedRoles.join(' / ')} accounts. You are currently logged in as a <span className="font-bold text-gray-900 uppercase">{role}</span>.
          </p>
        </div>
        <div className="pt-2 flex flex-col gap-3">
          <Link
            to={role === 'farmer' ? '/farmer/dashboard' : '/operator'}
            className="w-full inline-flex items-center justify-center gap-2 bg-agri-800 hover:bg-agri-900 text-white font-extrabold text-sm py-3 px-6 rounded-2xl shadow active:scale-95 transition"
          >
            <span>Go to My Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};