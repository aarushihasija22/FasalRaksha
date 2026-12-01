import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { AlertCircle } from 'lucide-react';

interface PrototypeBadgeProps {
  className?: string;
  size?: 'sm' | 'md';
}

export const PrototypeBadge: React.FC<PrototypeBadgeProps> = ({ className = '', size = 'md' }) => {
  const { t } = useLanguage();
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full bg-amber-100 text-amber-900 border border-amber-300 shadow-sm ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs sm:text-sm'
      } ${className}`}
      title="This value is generated for demonstration and simulation"
    >
      <AlertCircle className={size === 'sm' ? 'w-3.5 h-3.5 text-amber-700' : 'w-4 h-4 text-amber-700'} />
      <span>{t.prototypeBadge}</span>
    </span>
  );
};
