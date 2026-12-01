export type Language = 'hi' | 'en';
export type CropType = 'Tomato' | 'Potato' | 'Mango' | 'Apple' | 'Other';
export type ProfileRole = 'farmer' | 'operator' | 'admin' | 'judge';
export type AccountStatus = 'active' | 'suspended' | 'deactivated';
export type FarmerVerificationStatus = 'mobile_verified' | 'community_pending' | 'community_verified';
export type OperatorVerificationStatus = 'draft' | 'pending' | 'verified' | 'rejected' | 'suspended';
export type SoilType = 'Alluvial' | 'Black' | 'Red' | 'Sandy' | 'Loamy' | 'Clay' | 'Other' | 'Not sure';
export type OperatorDesignation = 'Owner' | 'Manager' | 'Supervisor';
export type ConsentType = 'general_service' | 'crop_guidance_storage' | 'optional_farm_data' | 'marketing';
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical' | 'Low' | 'Moderate' | 'High' | 'Critical';
export type UpdateSource = 'sensor_verified' | 'operator_updated' | 'demo';
export type FacilityStatus = 'available' | 'filling_fast' | 'full' | 'Available' | 'Filling Fast' | 'Full';
export type ChamberStatus = 'optimal' | 'warning' | 'high_risk' | 'critical' | 'Optimal' | 'Warning' | 'High risk' | 'Critical';
export type SensorSource = 'esp32' | 'simulated';
export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled' | 'completed' | 'Pending' | 'Confirmed' | 'Rejected' | 'Completed';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical' | 'Low' | 'Medium' | 'High' | 'Critical';
export type AlertStatus = 'active' | 'acknowledged' | 'resolved';

// 1. Core Profile
export interface Profile {
  id: string;
  role: ProfileRole;
  full_name: string;
  name?: string; // alias
  mobile_number?: string;
  phone?: string; // alias
  email?: string;
  preferred_language?: Language;
  preferredLanguage?: Language; // alias
  account_status?: AccountStatus;
  mobile_verified?: boolean;
  consent_version?: string;
  consent_given_at?: string;
  village?: string;
  district?: string;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
}

// 2. Farmer Specific Profile
export interface FarmerProfileDetails {
  id: string;
  profile_id: string;
  village: string;
  district: string;
  state: string;
  farm_size?: number;
  farm_size_unit?: 'Acre' | 'Hectare';
  soil_type?: SoilType;
  primary_crop: CropType | string;
  fpo_name?: string;
  alternate_contact?: string;
  verification_status: FarmerVerificationStatus;
  created_at?: string;
  updated_at?: string;
}

export type FarmerProfile = Profile & Partial<FarmerProfileDetails>;

// 3. Operator Specific Profile
export interface OperatorProfileDetails {
  id: string;
  profile_id: string;
  designation: OperatorDesignation;
  verification_status: OperatorVerificationStatus;
  verification_notes?: string;
  facility_id?: string;
  created_at?: string;
  updated_at?: string;
}

export type OperatorProfile = Profile & Partial<OperatorProfileDetails>;

// 4. Operator Verification Request
export interface OperatorVerificationRequest {
  id: string;
  operator_profile_id: string;
  facility_id?: string;
  document_url?: string;
  verification_method: 'document' | 'manual_review' | 'demo';
  status: 'pending' | 'approved' | 'rejected';
  reviewed_by?: string;
  reviewed_at?: string;
  rejection_reason?: string;
  created_at: string;
}

// 5. Consent Record
export interface ConsentRecord {
  id: string;
  profile_id: string;
  consent_type: ConsentType;
  consent_text_version: string;
  granted: boolean;
  created_at: string;
  withdrawn_at?: string;
}

// 6. Crop Batch
export interface CropBatch {
  id: string;
  farmer_id?: string;
  farmerId?: string;
  farmerName?: string;
  crop_type?: string;
  cropType?: CropType | string;
  quantity_kg?: number;
  quantityKg?: number;
  harvest_time?: string;
  harvestTimestamp?: string;
  notes?: string;
  conditionNotes?: string;
  status?: string;
  detectedIssue?: string;
  riskLevel?: any;
  confidencePercent?: number;
  safeWindowHoursMin?: number;
  safeWindowHoursMax?: number;
  potentialLossInr?: number;
  valueProtectedInr?: number;
  expectedValueTodayInr?: number;
  expectedValueTomorrowInr?: number;
  expectedValue48hInr?: number;
  imageUrl?: string;
  isDemo?: boolean;
  bookingId?: string;
  bookingStatus?: any;
  lastActionSummary?: string;
  created_at?: string;
  createdAt?: string;
}

// 7. Crop Scan
export interface CropScan {
  id: string;
  batch_id: string;
  image_url: string;
  detected_issue: string;
  risk_level: any;
  confidence: number;
  safe_window_hours_min: number;
  safe_window_hours_max: number;
  potential_loss_inr: number;
  protected_value_inr: number;
  is_demo_data: boolean;
  created_at: string;
}

// 8. Storage Facility
export interface StorageFacility {
  id: string;
  operator_id?: string;
  name: string;
  address: string;
  village?: string;
  district: string;
  state?: string;
  distance_km?: number;
  distanceKm?: number;
  crop_types?: string[];
  cropSuitability?: any[];
  price_per_kg_day?: number;
  pricePerKgPerDay?: number;
  total_capacity_kg?: number;
  totalCapacityKg?: number;
  available_capacity_kg?: number;
  availableCapacityKg?: number;
  number_of_chambers?: number;
  gst_number?: string;
  website_url?: string;
  operating_hours?: string;
  update_source?: UpdateSource;
  verification_status?: OperatorVerificationStatus;
  verificationType?: any;
  last_updated_at?: string;
  lastUpdatedTime?: string;
  status: any;
  isRecommended?: boolean;
  recommendedReason?: string;
  contactPhone?: string;
  rating?: number;
  coordinates?: { lat: number; lng: number };
}

// 9. Storage Chamber
export interface StorageChamber {
  id: string;
  facility_id?: string;
  facilityId?: string;
  facilityName?: string;
  chamber_code?: string;
  chamberCode?: string;
  crop_type?: string;
  cropStored?: any;
  capacity_kg?: number;
  capacityKg?: number;
  occupied_kg?: number;
  occupiedKg?: number;
  temperature_c?: number;
  temperatureC?: number;
  humidity_percent?: number;
  humidityRh?: number;
  spoilage_risk_percent?: number;
  spoilageRiskPercent?: number;
  status: any;
  alertMessage?: string;
  updated_at?: string;
  lastTelemetryAt?: string;
}

// 10. Sensor Reading
export interface SensorReading {
  id: string;
  chamber_id: string;
  temperature_c: number;
  humidity_percent: number;
  moisture_percent: number;
  source: SensorSource;
  recorded_at: string;
}

// 11. Booking
export interface Booking {
  id: string;
  batch_id?: string;
  batchId?: string;
  facility_id?: string;
  facilityId?: string;
  facilityName?: string;
  farmer_id?: string;
  farmerId?: string;
  farmerName?: string;
  farmerPhone?: string;
  farmerVillage?: string;
  farmerDistrict?: string;
  cropType?: any;
  quantity_kg?: number;
  quantityKg?: number;
  days?: number;
  durationDays?: number;
  arrival_time?: string;
  expectedArrivalTime?: string;
  estimated_cost_inr?: number;
  totalCostInr?: number;
  status: any;
  booking_code?: string;
  bookingCode?: string;
  created_at?: string;
  createdAt?: string;
  notes?: string;
}

// 12. Alert
export interface Alert {
  id: string;
  facilityId?: string;
  facilityName?: string;
  chamber_id?: string;
  chamberCode?: string;
  severity: any;
  title: string;
  description: string;
  recommended_action?: string;
  recommendedAction?: string;
  status?: any;
  isAcknowledged?: boolean;
  is_demo_data?: boolean;
  timestamp?: string;
  created_at?: string;
  resolved_at?: string;
  resolvedAt?: string;
}

export type FacilityAlert = Alert;

// 13. Recommendation
export interface Recommendation {
  id: string;
  batch_id: string;
  priority: number;
  title: string;
  description: string;
  expected_benefit: string;
  action_type: string;
  created_at: string;
}

// Telemetry Time-Series
export interface SensorTelemetryPoint {
  time: string;
  chamberA01Temp: number;
  chamberA01Hum: number;
  chamberB01Temp: number;
  chamberB01Hum: number;
  chamberB02Temp: number;
  chamberB02Hum: number;
}
export type SensorTelemetryHistory = SensorTelemetryPoint;