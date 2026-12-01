import React from 'react';
import { useOffline } from '../../context/OfflineContext';
import { useLanguage } from '../../context/LanguageContext';
import { WifiOff, RefreshCw } from 'lucide-react';

export const OfflineBanner: React.FC = () => {
  const { isOffline, isSimulatedOffline, toggleSimulatedOffline, offlineQueueCount } = useOffline();
  const { t } = useLanguage();

  if (!isOffline) return null;

  return (
    <div className="bg-gradient-to-r from-amber-700 to-amber-800 text-white px-4 py-2.5 shadow-md sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-amber-900/60 rounded-full animate-pulse">
            <WifiOff className="w-4 h-4 text-amber-200" />
          </div>
          <div>
            <span className="font-bold">{isSimulatedOffline ? '[Simulated Offline Mode] ' : ''}</span>
            <span>{t.offlineBanner}</span>
            {offlineQueueCount > 0 && (
              <span className="ml-2 bg-amber-900/80 px-2 py-0.5 rounded-full text-xs font-bold text-amber-200 border border-amber-600">
                {offlineQueueCount} items queued for sync
              </span>
            )}
          </div>
        </div>
        {isSimulatedOffline && (
          <button
            onClick={toggleSimulatedOffline}
            className="flex items-center gap-1 bg-white text-amber-900 px-2.5 py-1 rounded-lg text-xs font-bold shadow hover:bg-amber-50 active:scale-95 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Switch Online
          </button>
        )}
      </div>
    </div>
  );
};
