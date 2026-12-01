import React, { createContext, useContext, useState, useEffect } from 'react';

interface OfflineContextType {
  isOffline: boolean;
  isSimulatedOffline: boolean;
  setSimulatedOffline: (offline: boolean) => void;
  toggleSimulatedOffline: () => void;
  offlineQueueCount: number;
  addToOfflineQueue: (item: any) => void;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export const OfflineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [browserOffline, setBrowserOffline] = useState(!navigator.onLine);
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('fasalraksha_offline_queue');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleOnline = () => setBrowserOffline(false);
    const handleOffline = () => setBrowserOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const isOffline = browserOffline || simulatedOffline;

  const toggleSimulatedOffline = () => {
    setSimulatedOffline(prev => !prev);
  };

  const addToOfflineQueue = (item: any) => {
    const updated = [...offlineQueue, { ...item, queuedAt: new Date().toISOString() }];
    setOfflineQueue(updated);
    localStorage.setItem('fasalraksha_offline_queue', JSON.stringify(updated));
  };

  return (
    <OfflineContext.Provider
      value={{
        isOffline,
        isSimulatedOffline: simulatedOffline,
        setSimulatedOffline,
        toggleSimulatedOffline,
        offlineQueueCount: offlineQueue.length,
        addToOfflineQueue,
      }}
    >
      {children}
    </OfflineContext.Provider>
  );
};

export const useOffline = () => {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
};
