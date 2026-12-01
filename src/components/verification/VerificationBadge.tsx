import React from 'react';
import { ShieldCheck, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { FarmerVerificationStatus, OperatorVerificationStatus } from '../../types';

interface VerificationBadgeProps {
  type: 'farmer' | 'operator';
  status?: FarmerVerificationStatus | OperatorVerificationStatus | string;
  size?: 'sm' | 'md' | 'lg';
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  type,
  status = 'mobile_verified',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-black'
  }[size];

  if (type === 'farmer') {
    if (status === 'community_verified') {
      return (
        <span className={`inline-flex items-center rounded-full bg-emerald-600 text-white font-extrabold shadow-sm ${sizeClasses}`}>
          <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Community Verified</span>
        </span>
      );
    }
    return (
      <span className={`inline-flex items-center rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 font-extrabold ${sizeClasses}`}>
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
        <span>Mobile Verified</span>
      </span>
    );
  }

  if (status === 'verified') {
    return (
      <span className={`inline-flex items-center rounded-full bg-emerald-600 text-white font-black shadow-sm ${sizeClasses}`}>
        <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" />
        <span>Verified Facility</span>
      </span>
    );
  }

  if (status === 'pending') {
    return (
      <span className={`inline-flex items-center rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-bold ${sizeClasses}`}>
        <Clock className="w-3.5 h-3.5 text-amber-700" />
        <span>Pending Verification</span>
      </span>
    );
  }

  if (status === 'rejected') {
    return (
      <span className={`inline-flex items-center rounded-full bg-red-100 text-red-900 border border-red-300 font-bold ${sizeClasses}`}>
        <AlertTriangle className="w-3.5 h-3.5 text-red-700" />
        <span>Verification Rejected</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center rounded-full bg-gray-100 text-gray-700 border border-gray-300 font-semibold ${sizeClasses}`}>
      <span>Draft Facility</span>
    </span>
  );
};