import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Profile,
  FarmerProfile,
  OperatorProfile,
  CropBatch,
  CropScan,
  StorageFacility,
  StorageChamber,
  Booking,
  Alert,
  Recommendation,
  SensorTelemetryPoint
} from '../types';
import {
  SEED_PROFILES,
  SEED_FACILITIES,
  SEED_CHAMBERS,
  SEED_BATCHES,
  SEED_SCANS,
  SEED_RECOMMENDATIONS,
  SEED_BOOKINGS,
  SEED_ALERTS,
  INITIAL_TELEMETRY,
  INITIAL_FARMER,
  INITIAL_BATCHES,
  INITIAL_STORAGE_FACILITIES,
  INITIAL_CHAMBERS,
  INITIAL_BOOKINGS,
  INITIAL_ALERTS
} from '../data/seedData';
import { realtimeService } from '../services/supabaseService';

export interface BackendDataContextType {
  // Profiles
  currentProfile: Profile;
  setCurrentProfile: (p: Profile) => void;
  farmer: FarmerProfile;
  setFarmer: React.Dispatch<React.SetStateAction<FarmerProfile>>;
  profiles: Profile[];

  // Entities
  facilities: StorageFacility[];
  storageFacilities: StorageFacility[];
  setFacilities: React.Dispatch<React.SetStateAction<StorageFacility[]>>;
  setStorageFacilities: React.Dispatch<React.SetStateAction<StorageFacility[]>>;

  chambers: StorageChamber[];
  setChambers: React.Dispatch<React.SetStateAction<StorageChamber[]>>;

  batches: CropBatch[];
  setBatches: React.Dispatch<React.SetStateAction<CropBatch[]>>;

  scans: CropScan[];
  setScans: React.Dispatch<React.SetStateAction<CropScan[]>>;

  recommendations: Recommendation[];
  setRecommendations: React.Dispatch<React.SetStateAction<Recommendation[]>>;

  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;

  alerts: Alert[];
  setAlerts: React.Dispatch<React.SetStateAction<Alert[]>>;

  telemetryHistory: SensorTelemetryPoint[];
  setTelemetryHistory: React.Dispatch<React.SetStateAction<SensorTelemetryPoint[]>>;

  lastSensorTickTime: string;
  lastTelemetryTick: string;

  // Actions
  updateProfile: (data: Partial<Profile>) => Profile;
  updateFarmerProfile: (profile: Partial<FarmerProfile>) => void;
  registerFarmer: (data: Partial<FarmerProfile>) => FarmerProfile;

  addNewBatch: (batch: CropBatch) => void;
  addCropBatch: (batch: CropBatch) => void;
  createCropAssessment: (batchData: any, scanData: any, recsData: any[]) => { batch: CropBatch; scan: CropScan };
  getBatchDetails: (batchId: string) => { batch: CropBatch; scan?: CropScan; recommendations: Recommendation[]; booking?: Booking } | null;
  getBatchById: (id: string) => CropBatch | undefined;

  createBooking: (param1: any, param2?: any, param3?: any, param4?: any, param5?: any) => Booking;
  createBookingRequest: (payload: any) => Booking;

  acceptBooking: (bookingId: string) => void;
  rejectBooking: (bookingId: string) => void;

  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;

  triggerHumidityHazard: () => void;
  triggerHumiditySpike: () => void;
  triggerFreezingHazard: () => void;
  triggerFreezingRisk: () => void;

  resetDemoData: () => void;
  resetToDefaultSeed: () => void;
}

const BackendDataContext = createContext<BackendDataContextType | undefined>(undefined);

export const BackendDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<Profile[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_profiles');
      return saved ? JSON.parse(saved) : SEED_PROFILES;
    } catch {
      return SEED_PROFILES;
    }
  });

  const [currentProfile, setCurrentProfile] = useState<Profile>(() => profiles[0] || SEED_PROFILES[0]);
  const [farmer, setFarmer] = useState<FarmerProfile>(() => INITIAL_FARMER);

  const [facilities, setFacilities] = useState<StorageFacility[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_facilities');
      return saved ? JSON.parse(saved) : (SEED_FACILITIES.length > 0 ? SEED_FACILITIES : INITIAL_STORAGE_FACILITIES);
    } catch {
      return INITIAL_STORAGE_FACILITIES;
    }
  });

  const [chambers, setChambers] = useState<StorageChamber[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_chambers');
      return saved ? JSON.parse(saved) : (SEED_CHAMBERS.length > 0 ? SEED_CHAMBERS : INITIAL_CHAMBERS);
    } catch {
      return INITIAL_CHAMBERS;
    }
  });

  const [batches, setBatches] = useState<CropBatch[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_batches');
      return saved ? JSON.parse(saved) : (SEED_BATCHES.length > 0 ? SEED_BATCHES : INITIAL_BATCHES);
    } catch {
      return INITIAL_BATCHES;
    }
  });

  const [scans, setScans] = useState<CropScan[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_scans');
      return saved ? JSON.parse(saved) : SEED_SCANS;
    } catch {
      return SEED_SCANS;
    }
  });

  const [recommendations, setRecommendations] = useState<Recommendation[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_recommendations');
      return saved ? JSON.parse(saved) : SEED_RECOMMENDATIONS;
    } catch {
      return SEED_RECOMMENDATIONS;
    }
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_bookings');
      return saved ? JSON.parse(saved) : (SEED_BOOKINGS.length > 0 ? SEED_BOOKINGS : INITIAL_BOOKINGS);
    } catch {
      return INITIAL_BOOKINGS;
    }
  });

  const [alerts, setAlerts] = useState<Alert[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_alerts');
      return saved ? JSON.parse(saved) : (SEED_ALERTS.length > 0 ? SEED_ALERTS : INITIAL_ALERTS);
    } catch {
      return INITIAL_ALERTS;
    }
  });

  const [telemetryHistory, setTelemetryHistory] = useState<SensorTelemetryPoint[]>(() => {
    try {
      const saved = localStorage.getItem('fasal_telemetry');
      return saved ? JSON.parse(saved) : INITIAL_TELEMETRY;
    } catch {
      return INITIAL_TELEMETRY;
    }
  });

  const [lastSensorTickTime, setLastSensorTickTime] = useState<string>(new Date().toLocaleTimeString('en-IN'));

  useEffect(() => { localStorage.setItem('fasal_profiles', JSON.stringify(profiles)); }, [profiles]);
  useEffect(() => { localStorage.setItem('fasal_facilities', JSON.stringify(facilities)); }, [facilities]);
  useEffect(() => { localStorage.setItem('fasal_chambers', JSON.stringify(chambers)); }, [chambers]);
  useEffect(() => { localStorage.setItem('fasal_batches', JSON.stringify(batches)); }, [batches]);
  useEffect(() => { localStorage.setItem('fasal_scans', JSON.stringify(scans)); }, [scans]);
  useEffect(() => { localStorage.setItem('fasal_recommendations', JSON.stringify(recommendations)); }, [recommendations]);
  useEffect(() => { localStorage.setItem('fasal_bookings', JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem('fasal_alerts', JSON.stringify(alerts)); }, [alerts]);
  useEffect(() => { localStorage.setItem('fasal_telemetry', JSON.stringify(telemetryHistory)); }, [telemetryHistory]);

  // Realtime Supabase
  useEffect(() => {
    const unsubBookings = realtimeService.subscribeToBookings((payload) => {
      if (payload.new) {
        setBookings(prev => {
          const exists = prev.some(b => b.id === payload.new.id);
          if (exists) return prev.map(b => b.id === payload.new.id ? payload.new : b);
          return [payload.new, ...prev];
        });
      }
    });

    const unsubChambers = realtimeService.subscribeToChambers((payload) => {
      if (payload.new) {
        setChambers(prev => prev.map(c => c.id === payload.new.id ? payload.new : c));
      }
    });

    const unsubAlerts = realtimeService.subscribeToAlerts((payload) => {
      if (payload.new) {
        setAlerts(prev => {
          const exists = prev.some(a => a.id === payload.new.id);
          if (exists) return prev.map(a => a.id === payload.new.id ? payload.new : a);
          return [payload.new, ...prev];
        });
      }
    });

    return () => {
      unsubBookings();
      unsubChambers();
      unsubAlerts();
    };
  }, []);

  // Sensor Telemetry Heartbeat
  useEffect(() => {
    const interval = setInterval(() => {
      const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastSensorTickTime(timeStr);

      setChambers(prev =>
        prev.map(c => {
          const currentTemp = c.temperature_c ?? c.temperatureC ?? 3.2;
          const currentHum = c.humidity_percent ?? c.humidityRh ?? 85.0;
          const tempDelta = (Math.random() - 0.5) * 0.08;
          const humDelta = (Math.random() - 0.5) * 0.3;
          const newTemp = parseFloat((currentTemp + tempDelta).toFixed(1));
          const newHum = parseFloat((currentHum + humDelta).toFixed(1));
          return {
            ...c,
            temperature_c: newTemp,
            temperatureC: newTemp,
            humidity_percent: newHum,
            humidityRh: newHum,
            updated_at: `Just now (${timeStr})`,
            lastTelemetryAt: `Just now (${timeStr})`
          };
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const updateProfile = useCallback((data: Partial<Profile>): Profile => {
    const updated: Profile = { ...currentProfile, ...data };
    setCurrentProfile(updated);
    setProfiles(prev => prev.map(p => p.id === updated.id ? updated : p));
    return updated;
  }, [currentProfile]);

  const updateFarmerProfile = useCallback((data: Partial<FarmerProfile>) => {
    setFarmer(prev => ({ ...prev, ...data }));
    updateProfile(data);
  }, [updateProfile]);

  const registerFarmer = useCallback((data: Partial<FarmerProfile>): FarmerProfile => {
    const updated: FarmerProfile = { ...farmer, ...data };
    setFarmer(updated);
    updateProfile(data);
    return updated;
  }, [farmer, updateProfile]);

  const addNewBatch = useCallback((batch: CropBatch) => {
    setBatches(prev => [batch, ...prev]);
  }, []);

  const addCropBatch = useCallback((batch: CropBatch) => {
    addNewBatch(batch);
  }, [addNewBatch]);

  const createCropAssessment = useCallback((
    batchData: any,
    scanData: any,
    recsData: any[]
  ) => {
    const batchId = `batch-${Date.now()}`;
    const newBatch: CropBatch = {
      id: batchId,
      created_at: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      ...batchData
    };

    const newScan: CropScan = {
      id: `scan-${Date.now()}`,
      batch_id: batchId,
      created_at: new Date().toISOString(),
      ...scanData
    };

    const newRecs: Recommendation[] = recsData.map((r, i) => ({
      id: `rec-${Date.now()}-${i}`,
      batch_id: batchId,
      created_at: new Date().toISOString(),
      ...r
    }));

    setBatches(prev => [newBatch, ...prev]);
    setScans(prev => [newScan, ...prev]);
    setRecommendations(prev => [...newRecs, ...prev]);

    return { batch: newBatch, scan: newScan };
  }, []);

  const getBatchDetails = useCallback((batchId: string) => {
    const batch = batches.find(b => b.id === batchId) || SEED_BATCHES.find(b => b.id === batchId) || INITIAL_BATCHES[0];
    if (!batch) return null;

    const scan = scans.find(s => s.batch_id === batch.id) || SEED_SCANS.find(s => s.batch_id === batch.id) || SEED_SCANS[0];
    const recs = recommendations.filter(r => r.batch_id === batch.id);
    const booking = bookings.find(bk => bk.batch_id === batch.id || bk.batchId === batch.id);

    return {
      batch,
      scan: scan || SEED_SCANS[0],
      recommendations: recs.length > 0 ? recs : SEED_RECOMMENDATIONS,
      booking
    };
  }, [batches, scans, recommendations, bookings]);

  const getBatchById = useCallback((id: string): CropBatch | undefined => {
    return batches.find(b => b.id === id) || INITIAL_BATCHES.find(b => b.id === id);
  }, [batches]);

  const createBooking = useCallback((param1: any, param2?: any, param3?: any, param4?: any, param5?: any): Booking => {
    let facilityId = 'facility-greenfresh';
    let quantityKg = 60;
    let days = 2;
    let arrivalTime = 'Today, 6:00 PM';
    let batchId: string | undefined = undefined;

    if (typeof param1 === 'object' && param1 !== null) {
      facilityId = param1.facilityId || param1.facility_id || facilityId;
      quantityKg = param1.quantityKg || param1.quantity_kg || quantityKg;
      days = param1.days || param1.durationDays || days;
      arrivalTime = param1.arrivalTime || param1.expectedArrivalTime || arrivalTime;
      batchId = param1.batchId || param1.batch_id;
    } else {
      facilityId = param1 || facilityId;
      quantityKg = param2 || quantityKg;
      days = param3 || days;
      arrivalTime = param4 || arrivalTime;
      batchId = param5;
    }

    const facility = facilities.find(f => f.id === facilityId) || facilities[0];
    const rate = facility.price_per_kg_day || facility.pricePerKgPerDay || 1.5;
    const totalCost = quantityKg * days * rate;
    const bookingCode = `GF-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      batch_id: batchId || '20000000-0000-0000-0000-000000000001',
      batchId: batchId || '20000000-0000-0000-0000-000000000001',
      facility_id: facilityId,
      facilityId,
      facilityName: facility.name,
      farmer_id: currentProfile.id,
      farmerId: currentProfile.id,
      farmerName: currentProfile.full_name || currentProfile.name || 'Sunita Devi',
      farmerPhone: currentProfile.mobile_number || currentProfile.phone || '+91 98765 43210',
      farmerVillage: currentProfile.village || 'Rampur',
      farmerDistrict: currentProfile.district || 'Samastipur',
      cropType: 'Tomato',
      quantity_kg: quantityKg,
      quantityKg,
      days,
      durationDays: days,
      arrival_time: arrivalTime,
      expectedArrivalTime: arrivalTime,
      estimated_cost_inr: totalCost,
      totalCostInr: totalCost,
      status: 'pending',
      booking_code: bookingCode,
      bookingCode,
      created_at: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    setBookings(prev => [newBooking, ...prev]);

    if (batchId) {
      setBatches(prev => prev.map(b => b.id === batchId ? { ...b, status: 'booking_pending', bookingStatus: 'Pending', bookingId: bookingCode } : b));
    }

    return newBooking;
  }, [facilities, currentProfile]);

  const createBookingRequest = useCallback((payload: any) => createBooking(payload), [createBooking]);

  const acceptBooking = useCallback((bookingId: string) => {
    let updatedBooking: Booking | undefined;
    setBookings(prev =>
      prev.map(b => {
        if (b.id === bookingId || b.booking_code === bookingId || b.bookingCode === bookingId) {
          updatedBooking = { ...b, status: 'confirmed' };
          return updatedBooking;
        }
        return b;
      })
    );

    setBatches(prev =>
      prev.map(b => {
        if (b.id === updatedBooking?.batch_id || b.id === updatedBooking?.batchId || b.id === '20000000-0000-0000-0000-000000000001' || b.id === 'batch-sunita-tomato') {
          return { ...b, status: 'confirmed', bookingStatus: 'Confirmed' };
        }
        return b;
      })
    );

    setFacilities(prev =>
      prev.map(f =>
        f.id === 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa' || f.id === 'facility-greenfresh'
          ? {
              ...f,
              available_capacity_kg: Math.max(0, (f.available_capacity_kg || f.availableCapacityKg || 180) - 60),
              availableCapacityKg: Math.max(0, (f.available_capacity_kg || f.availableCapacityKg || 180) - 60),
              last_updated_at: 'Just now (Booking confirmed)',
              lastUpdatedTime: 'Just now (Booking confirmed)'
            }
          : f
      )
    );
  }, []);

  const rejectBooking = useCallback((bookingId: string) => {
    setBookings(prev =>
      prev.map(b => (b.id === bookingId || b.booking_code === bookingId || b.bookingCode === bookingId) ? { ...b, status: 'rejected' } : b)
    );
  }, []);

  const acknowledgeAlert = useCallback((alertId: string) => {
    setAlerts(prev =>
      prev.map(a => a.id === alertId ? { ...a, status: 'acknowledged', isAcknowledged: true } : a)
    );
  }, []);

  const resolveAlert = useCallback((alertId: string) => {
    setAlerts(prev =>
      prev.map(a => a.id === alertId ? { ...a, status: 'resolved', isAcknowledged: true, resolved_at: new Date().toISOString(), resolvedAt: new Date().toISOString() } : a)
    );
  }, []);

  const triggerHumidityHazard = useCallback(() => {
    setChambers(prev =>
      prev.map(c =>
        (c.chamber_code === 'Chamber B-01' || c.chamberCode === 'Chamber B-01')
          ? { ...c, humidity_percent: 94.0, humidityRh: 94.0, spoilage_risk_percent: 67.0, spoilageRiskPercent: 67.0, status: 'high_risk' }
          : c
      )
    );
  }, []);

  const triggerFreezingHazard = useCallback(() => {
    setChambers(prev =>
      prev.map(c =>
        (c.chamber_code === 'Chamber B-02' || c.chamberCode === 'Chamber B-02')
          ? { ...c, temperature_c: -0.5, temperatureC: -0.5, spoilage_risk_percent: 92.0, spoilageRiskPercent: 92.0, status: 'critical' }
          : c
      )
    );
  }, []);

  const resetDemoData = useCallback(() => {
    setProfiles(SEED_PROFILES);
    setCurrentProfile(SEED_PROFILES[0]);
    setFarmer(INITIAL_FARMER);
    setFacilities(INITIAL_STORAGE_FACILITIES);
    setChambers(INITIAL_CHAMBERS);
    setBatches(INITIAL_BATCHES);
    setScans(SEED_SCANS);
    setRecommendations(SEED_RECOMMENDATIONS);
    setBookings(INITIAL_BOOKINGS);
    setAlerts(INITIAL_ALERTS);
    setTelemetryHistory(INITIAL_TELEMETRY);

    localStorage.removeItem('fasal_profiles');
    localStorage.removeItem('fasal_farmer');
    localStorage.removeItem('fasal_facilities');
    localStorage.removeItem('fasal_chambers');
    localStorage.removeItem('fasal_batches');
    localStorage.removeItem('fasal_scans');
    localStorage.removeItem('fasal_recommendations');
    localStorage.removeItem('fasal_bookings');
    localStorage.removeItem('fasal_alerts');
    localStorage.removeItem('fasal_telemetry');
  }, []);

  return (
    <BackendDataContext.Provider
      value={{
        currentProfile,
        setCurrentProfile,
        farmer,
        setFarmer,
        profiles,
        facilities,
        storageFacilities: facilities,
        setFacilities,
        setStorageFacilities: setFacilities,
        chambers,
        setChambers,
        batches,
        setBatches,
        scans,
        setScans,
        recommendations,
        setRecommendations,
        bookings,
        setBookings,
        alerts,
        setAlerts,
        telemetryHistory,
        setTelemetryHistory,
        lastSensorTickTime,
        lastTelemetryTick: lastSensorTickTime,
        updateProfile,
        updateFarmerProfile,
        registerFarmer,
        addNewBatch,
        addCropBatch,
        createCropAssessment,
        getBatchDetails,
        getBatchById,
        createBooking,
        createBookingRequest,
        acceptBooking,
        rejectBooking,
        acknowledgeAlert,
        resolveAlert,
        triggerHumidityHazard,
        triggerHumiditySpike: triggerHumidityHazard,
        triggerFreezingHazard,
        triggerFreezingRisk: triggerFreezingHazard,
        resetDemoData,
        resetToDefaultSeed: resetDemoData,
      }}
    >
      {children}
    </BackendDataContext.Provider>
  );
};

export const useBackendData = () => {
  const context = useContext(BackendDataContext);
  if (!context) {
    throw new Error('useBackendData must be used within a BackendDataProvider');
  }
  return context;
};

export const useAppData = useBackendData;
export const AppDataProvider = BackendDataProvider;