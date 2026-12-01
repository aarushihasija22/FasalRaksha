import React from 'react';
import { CropType } from '../../types';

interface CropCardProps {
  type: CropType;
  label: string;
  selected: boolean;
  onSelect: (type: CropType) => void;
  emoji: string;
  description: string;
}

export const CropCard: React.FC<CropCardProps> = ({
  type,
  label,
  selected,
  onSelect,
  emoji,
  description
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(type)}
      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-3 text-center transition-all duration-200 active:scale-95 ${
        selected
          ? 'bg-agri-50 border-agri-600 ring-4 ring-agri-600/20 shadow-md scale-[1.02]'
          : 'bg-white border-gray-200 hover:border-agri-300 hover:bg-cream-50'
      }`}
    >
      <div className="text-4xl mb-2 filter drop-shadow-sm">{emoji}</div>
      <span className="font-extrabold text-base text-gray-900">{label}</span>
      <span className="text-xs text-gray-500 mt-0.5">{description}</span>
      {selected && (
        <span className="mt-2 text-xs font-bold text-agri-700 bg-agri-100 px-2.5 py-0.5 rounded-full">
          ✓ Selected
        </span>
      )}
    </button>
  );
};
