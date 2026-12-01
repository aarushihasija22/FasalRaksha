import { supabase, isLiveSupabase } from '../lib/supabase';
import {
  Profile,
  CropBatch,
  CropScan,
  StorageFacility,
  StorageChamber,
  SensorReading,
  Booking,
  Alert,
  Recommendation
} from '../types/database.types';

// ============================================================================
// 1. PROFILES SERVICE
// ============================================================================
export const profileService = {
  async getProfile(profileId: string): Promise<Profile | null> {
    if (!isLiveSupabase) return null;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', profileId)
      .single();
    if (error) throw error;
    return data;
  },

  async upsertProfile(profile: Partial<Profile>): Promise<Profile> {
    if (!isLiveSupabase) return profile as Profile;
    const { data, error } = await supabase
      .from('profiles')
      .upsert(profile)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

// ============================================================================
// 2. CROP BATCHES & SCANS SERVICE
// ============================================================================
export const cropService = {
  async createBatch(batch: Omit<CropBatch, 'id' | 'created_at'>): Promise<CropBatch> {
    if (!isLiveSupabase) {
      return {
        id: `batch-${Date.now()}`,
        created_at: new Date().toISOString(),
        ...batch
      };
    }
    const { data, error } = await supabase
      .from('crop_batches')
      .insert(batch)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async createScan(scan: Omit<CropScan, 'id' | 'created_at'>): Promise<CropScan> {
    if (!isLiveSupabase) {
      return {
        id: `scan-${Date.now()}`,
        created_at: new Date().toISOString(),
        ...scan
      };
    }
    const { data, error } = await supabase
      .from('crop_scans')
      .insert(scan)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async createRecommendations(recs: Omit<Recommendation, 'id' | 'created_at'>[]): Promise<Recommendation[]> {
    if (!isLiveSupabase) {
      return recs.map((r, i) => ({
        id: `rec-${Date.now()}-${i}`,
        created_at: new Date().toISOString(),
        ...r
      }));
    }
    const { data, error } = await supabase
      .from('recommendations')
      .insert(recs)
      .select();
    if (error) throw error;
    return data;
  },

  async uploadCropImage(file: File, farmerId: string): Promise<string> {
    if (!isLiveSupabase) {
      return URL.createObjectURL(file);
    }
    const fileExt = file.name.split('.').pop();
    const filePath = `${farmerId}/${Date.now()}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from('crop-images')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('crop-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  }
};

// ============================================================================
// 3. STORAGE FACILITIES & CHAMBERS SERVICE
// ============================================================================
export const storageService = {
  async getFacilities(): Promise<StorageFacility[]> {
    if (!isLiveSupabase) return [];
    const { data, error } = await supabase
      .from('storage_facilities')
      .select('*')
      .order('distance_km', { ascending: true });
    if (error) throw error;
    return data;
  },

  async getChambers(facilityId?: string): Promise<StorageChamber[]> {
    if (!isLiveSupabase) return [];
    let query = supabase.from('storage_chambers').select('*');
    if (facilityId) query = query.eq('facility_id', facilityId);
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async insertSensorReading(reading: Omit<SensorReading, 'id' | 'recorded_at'>): Promise<SensorReading> {
    if (!isLiveSupabase) {
      return {
        id: `reading-${Date.now()}`,
        recorded_at: new Date().toISOString(),
        ...reading
      };
    }
    const { data, error } = await supabase
      .from('sensor_readings')
      .insert(reading)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

// ============================================================================
// 4. BOOKINGS SERVICE
// ============================================================================
export const bookingService = {
  async createBooking(booking: Omit<Booking, 'id' | 'created_at'>): Promise<Booking> {
    if (!isLiveSupabase) {
      return {
        id: `booking-${Date.now()}`,
        created_at: new Date().toISOString(),
        ...booking
      };
    }
    const { data, error } = await supabase
      .from('bookings')
      .insert(booking)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateBookingStatus(bookingId: string, status: Booking['status']): Promise<Booking> {
    if (!isLiveSupabase) {
      return { id: bookingId, status } as Booking;
    }
    const { data, error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', bookingId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

// ============================================================================
// 5. ALERTS SERVICE
// ============================================================================
export const alertService = {
  async getAlerts(): Promise<Alert[]> {
    if (!isLiveSupabase) return [];
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async updateAlertStatus(alertId: string, status: Alert['status']): Promise<Alert> {
    if (!isLiveSupabase) {
      return { id: alertId, status, resolved_at: status === 'resolved' ? new Date().toISOString() : undefined } as Alert;
    }
    const { data, error } = await supabase
      .from('alerts')
      .update({
        status,
        resolved_at: status === 'resolved' ? new Date().toISOString() : null
      })
      .eq('id', alertId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

// ============================================================================
// 6. REALTIME SUBSCRIPTIONS
// ============================================================================
export const realtimeService = {
  subscribeToBookings(onUpdate: (payload: any) => void) {
    if (!isLiveSupabase) return () => {};
    const channel = supabase
      .channel('public:bookings')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, onUpdate)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  },

  subscribeToChambers(onUpdate: (payload: any) => void) {
    if (!isLiveSupabase) return () => {};
    const channel = supabase
      .channel('public:storage_chambers')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'storage_chambers' }, onUpdate)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  },

  subscribeToAlerts(onUpdate: (payload: any) => void) {
    if (!isLiveSupabase) return () => {};
    const channel = supabase
      .channel('public:alerts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'alerts' }, onUpdate)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }
};