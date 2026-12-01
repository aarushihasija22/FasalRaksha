import {
  Profile,
  FarmerProfile,
  CropBatch,
  CropScan,
  StorageFacility,
  StorageChamber,
  Booking,
  Alert,
  Recommendation,
  SensorTelemetryPoint
} from '../types';

export const INITIAL_FARMER: FarmerProfile = {
  id: '11111111-1111-1111-1111-111111111111',
  full_name: 'Sunita Devi (सुनीता देवी)',
  name: 'Sunita Devi (सुनीता देवी)',
  phone: '+91 98765 43210',
  role: 'farmer',
  village: 'Rampur',
  district: 'Samastipur',
  preferred_language: 'hi',
  preferredLanguage: 'hi',
  created_at: new Date().toISOString(),
  createdAt: new Date().toISOString()
};

export const SEED_PROFILES: Profile[] = [
  INITIAL_FARMER,
  {
    id: '22222222-2222-2222-2222-222222222222',
    full_name: 'Ramesh Patel (रमेश पटेल)',
    phone: '+91 94310 22345',
    role: 'operator',
    village: 'Samastipur Rural',
    district: 'Samastipur',
    preferred_language: 'hi',
    created_at: new Date().toISOString()
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    full_name: 'SIH Hackathon Judge Panel',
    phone: '+91 99999 00000',
    role: 'judge',
    village: 'Grand Finale',
    district: 'Samastipur',
    preferred_language: 'en',
    created_at: new Date().toISOString()
  }
];

export const INITIAL_STORAGE_FACILITIES: StorageFacility[] = [
  {
    id: 'facility-greenfresh',
    name: 'GreenFresh Cold Store (ग्रीनफ्रेश कोल्ड स्टोर)',
    distance_km: 8.0,
    distanceKm: 8.0,
    crop_types: ['Tomato', 'Potato', 'Mango', 'Apple'],
    cropSuitability: ['Tomato', 'Potato', 'Mango', 'Apple'],
    available_capacity_kg: 180,
    availableCapacityKg: 180,
    total_capacity_kg: 50000,
    totalCapacityKg: 50000,
    price_per_kg_day: 1.50,
    pricePerKgPerDay: 1.50,
    last_updated_at: '4 minutes ago',
    lastUpdatedTime: '4 minutes ago',
    status: 'Available',
    verificationType: 'Sensor verified',
    isRecommended: true,
    recommendedReason: 'Available space matches your 60 kg requirement and your crop is safe for 24–36 hours.',
    address: 'Plot 12, Agri Corridor Road, Samastipur Rural',
    district: 'Samastipur',
    contactPhone: '+91 94310 22345',
    rating: 4.8,
    coordinates: { lat: 25.864, lng: 85.782 }
  },
  {
    id: 'facility-krishi',
    name: 'Krishi Storage Centre (कृषि भंडारण केंद्र)',
    distance_km: 14.0,
    distanceKm: 14.0,
    crop_types: ['Tomato', 'Potato', 'Mango'],
    cropSuitability: ['Tomato', 'Potato', 'Mango'],
    available_capacity_kg: 120,
    availableCapacityKg: 120,
    total_capacity_kg: 35000,
    totalCapacityKg: 35000,
    price_per_kg_day: 1.20,
    pricePerKgPerDay: 1.20,
    last_updated_at: '12 minutes ago',
    lastUpdatedTime: '12 minutes ago',
    status: 'Filling Fast',
    verificationType: 'Operator updated',
    isRecommended: false,
    address: 'NH-28 Bypass, Near Kisan Mandi, Samastipur',
    district: 'Samastipur',
    contactPhone: '+91 98350 77112',
    rating: 4.5,
    coordinates: { lat: 25.892, lng: 85.830 }
  },
  {
    id: 'facility-district',
    name: 'District Agri Hub (जिला कृषि हब)',
    distance_km: 22.0,
    distanceKm: 22.0,
    crop_types: ['Tomato', 'Apple', 'Mango', 'Potato'],
    cropSuitability: ['Tomato', 'Apple', 'Mango', 'Potato'],
    available_capacity_kg: 0,
    availableCapacityKg: 0,
    total_capacity_kg: 80000,
    totalCapacityKg: 80000,
    price_per_kg_day: 1.00,
    pricePerKgPerDay: 1.00,
    last_updated_at: '35 minutes ago',
    lastUpdatedTime: '35 minutes ago',
    status: 'Full',
    verificationType: 'Sensor verified',
    isRecommended: false,
    address: 'Industrial Area Phase 2, Darbhanga Road',
    district: 'Samastipur',
    contactPhone: '+91 91220 88990',
    rating: 4.2,
    coordinates: { lat: 25.950, lng: 85.890 }
  }
];

export const SEED_FACILITIES = INITIAL_STORAGE_FACILITIES;

export const INITIAL_CHAMBERS: StorageChamber[] = [
  {
    id: 'chamber-a01',
    facility_id: 'facility-greenfresh',
    facilityId: 'facility-greenfresh',
    facilityName: 'GreenFresh Cold Store',
    chamber_code: 'Chamber A-01',
    chamberCode: 'Chamber A-01',
    crop_type: 'Potato',
    cropStored: 'Potato',
    temperature_c: 3.2,
    temperatureC: 3.2,
    humidity_percent: 85,
    humidityRh: 85,
    spoilage_risk_percent: 8,
    spoilageRiskPercent: 8,
    status: 'Optimal',
    capacity_kg: 25000,
    capacityKg: 25000,
    occupied_kg: 21000,
    occupiedKg: 21000,
    updated_at: 'Just now (Live)',
    lastTelemetryAt: 'Just now (Live)'
  },
  {
    id: 'chamber-b01',
    facility_id: 'facility-greenfresh',
    facilityId: 'facility-greenfresh',
    facilityName: 'GreenFresh Cold Store',
    chamber_code: 'Chamber B-01',
    chamberCode: 'Chamber B-01',
    crop_type: 'Tomato',
    cropStored: 'Tomato',
    temperature_c: 7.5,
    temperatureC: 7.5,
    humidity_percent: 94,
    humidityRh: 94,
    spoilage_risk_percent: 67,
    spoilageRiskPercent: 67,
    status: 'High risk',
    capacity_kg: 15000,
    capacityKg: 15000,
    occupied_kg: 14820,
    occupiedKg: 14820,
    alertMessage: 'Humidity is 94%. Inspect for mould and increase ventilation.',
    updated_at: 'Just now (Live)',
    lastTelemetryAt: 'Just now (Live)'
  },
  {
    id: 'chamber-b02',
    facility_id: 'facility-greenfresh',
    facilityId: 'facility-greenfresh',
    facilityName: 'GreenFresh Cold Store',
    chamber_code: 'Chamber B-02',
    chamberCode: 'Chamber B-02',
    crop_type: 'Apple',
    cropStored: 'Apple',
    temperature_c: -0.5,
    temperatureC: -0.5,
    humidity_percent: 88,
    humidityRh: 88,
    spoilage_risk_percent: 92,
    spoilageRiskPercent: 92,
    status: 'Critical',
    capacity_kg: 10000,
    capacityKg: 10000,
    occupied_kg: 9200,
    occupiedKg: 9200,
    alertMessage: 'Freezing risk imminent. Raise setpoint to 0.5°C immediately.',
    updated_at: 'Just now (Live)',
    lastTelemetryAt: 'Just now (Live)'
  }
];

export const SEED_CHAMBERS = INITIAL_CHAMBERS;

export const INITIAL_BATCHES: CropBatch[] = [
  {
    id: 'batch-sunita-tomato',
    farmer_id: '11111111-1111-1111-1111-111111111111',
    farmerId: '11111111-1111-1111-1111-111111111111',
    farmerName: 'Sunita Devi',
    crop_type: 'Tomato',
    cropType: 'Tomato',
    quantity_kg: 100,
    quantityKg: 100,
    harvest_time: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    harvestTimestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    imageUrl: '/demo-crops/spoiled-tomato.svg',
    notes: 'Morning harvest, heat buildup observed in field crates.',
    conditionNotes: 'Morning harvest, heat buildup observed in field crates.',
    detectedIssue: 'Early spoilage / possible fungal damage',
    riskLevel: 'High',
    confidencePercent: 89,
    safeWindowHoursMin: 24,
    safeWindowHoursMax: 36,
    potentialLossInr: 1600,
    valueProtectedInr: 1350,
    expectedValueTodayInr: 4000,
    expectedValueTomorrowInr: 3200,
    expectedValue48hInr: 2300,
    bookingId: 'GF-1042',
    bookingStatus: 'Pending',
    lastActionSummary: 'Reservation request sent to GreenFresh Cold Store (60 kg)',
    isDemo: true,
    created_at: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString()
  },
  {
    id: 'batch-sunita-potato',
    farmer_id: '11111111-1111-1111-1111-111111111111',
    farmerId: '11111111-1111-1111-1111-111111111111',
    farmerName: 'Sunita Devi',
    crop_type: 'Potato',
    cropType: 'Potato',
    quantity_kg: 450,
    quantityKg: 450,
    harvest_time: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    harvestTimestamp: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    imageUrl: '/demo-crops/potato-batch.svg',
    notes: 'Cured harvest batch stored in dry shed.',
    conditionNotes: 'Cured harvest batch, stored in dry shed.',
    detectedIssue: 'Healthy batch / low moisture loss',
    riskLevel: 'Low',
    confidencePercent: 95,
    safeWindowHoursMin: 120,
    safeWindowHoursMax: 180,
    potentialLossInr: 300,
    valueProtectedInr: 4200,
    expectedValueTodayInr: 6750,
    expectedValueTomorrowInr: 6700,
    expectedValue48hInr: 6500,
    bookingStatus: 'Completed',
    lastActionSummary: 'Stored at Krishi Storage Centre',
    isDemo: true,
    created_at: new Date(Date.now() - 40 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 40 * 3600 * 1000).toISOString()
  }
];

export const SEED_BATCHES = INITIAL_BATCHES;

export const SEED_SCANS: CropScan[] = [
  {
    id: '30000000-0000-0000-0000-000000000001',
    batch_id: 'batch-sunita-tomato',
    image_url: '/demo-crops/spoiled-tomato.svg',
    detected_issue: 'Early spoilage / possible fungal damage',
    risk_level: 'high',
    confidence: 89.0,
    safe_window_hours_min: 24,
    safe_window_hours_max: 36,
    potential_loss_inr: 1600.0,
    protected_value_inr: 1350.0,
    is_demo_data: true,
    created_at: new Date(Date.now() - 3 * 3600 * 1000).toISOString()
  }
];

export const SEED_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-sunita-1',
    batch_id: 'batch-sunita-tomato',
    priority: 1,
    title: 'खराब टमाटर तुरंत अलग करें (Separate damaged produce)',
    description: 'संक्रमित टमाटर बाकी 100 किग्रा फसल को भी खराब कर देंगे। अभी छांट लें।',
    expected_benefit: 'संक्रमण फैलाव रोकथाम',
    action_type: 'sorting',
    created_at: new Date().toISOString()
  },
  {
    id: 'rec-sunita-2',
    batch_id: 'batch-sunita-tomato',
    priority: 2,
    title: 'पास का शीतगृह आरक्षित करें (Reserve nearby cold storage)',
    description: 'ग्रीनफ्रेश कोल्ड स्टोर (8 किमी) में 180 किग्रा जगह उपलब्ध है। 60 किग्रा तुरंत सुरक्षित करें।',
    expected_benefit: '₹1,350 मूल्य संरक्षण',
    action_type: 'storage_booking',
    created_at: new Date().toISOString()
  },
  {
    id: 'rec-sunita-3',
    batch_id: 'batch-sunita-tomato',
    priority: 3,
    title: 'शेष स्वस्थ उपज 24 घंटे में बेचें (Sell healthy crop within 24h)',
    description: 'मंडी में तुरंत बेचकर ₹40/किग्रा का पूरा मूल्य प्राप्त करें।',
    expected_benefit: 'ताजा भाव प्राप्ति',
    action_type: 'market_sale',
    created_at: new Date().toISOString()
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'booking-sunita-gf-1042',
    booking_code: 'GF-1042',
    bookingCode: 'GF-1042',
    batch_id: 'batch-sunita-tomato',
    batchId: 'batch-sunita-tomato',
    farmer_id: '11111111-1111-1111-1111-111111111111',
    farmerId: '11111111-1111-1111-1111-111111111111',
    farmerName: 'Sunita Devi',
    farmerPhone: '+91 98765 43210',
    farmerVillage: 'Rampur',
    farmerDistrict: 'Samastipur',
    facility_id: 'facility-greenfresh',
    facilityId: 'facility-greenfresh',
    facilityName: 'GreenFresh Cold Store',
    cropType: 'Tomato',
    quantity_kg: 60,
    quantityKg: 60,
    days: 2,
    durationDays: 2,
    arrival_time: 'Today, 6:00 PM',
    expectedArrivalTime: 'Today, 6:00 PM',
    estimated_cost_inr: 180,
    totalCostInr: 180,
    status: 'Pending',
    created_at: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    notes: 'Prioritized batch from FasalRaksha risk alert (fungal danger).'
  }
];

export const SEED_BOOKINGS = INITIAL_BOOKINGS;

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'alert-crit-b02',
    facilityId: 'facility-greenfresh',
    facilityName: 'GreenFresh Cold Store',
    chamber_id: 'chamber-b02',
    chamberCode: 'Chamber B-02',
    severity: 'Critical',
    title: 'B-02 Apple temperature is -0.5°C (Freezing hazard)',
    description: 'Chamber temperature dropped below critical freezing threshold (-0.5°C). Apples risk cellular freezing and irreversible tissue collapse.',
    recommended_action: 'Raise setpoint to 0.5°C immediately and check evaporator fan coil defrost cycle.',
    recommendedAction: 'Raise setpoint to 0.5°C immediately and check evaporator fan coil defrost cycle.',
    status: 'active',
    is_demo_data: true,
    timestamp: '8 mins ago',
    created_at: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    isAcknowledged: false
  },
  {
    id: 'alert-high-b01',
    facilityId: 'facility-greenfresh',
    facilityName: 'GreenFresh Cold Store',
    chamber_id: 'chamber-b01',
    chamberCode: 'Chamber B-01',
    severity: 'High',
    title: 'B-01 Tomato humidity is 94% (Condensation & mould danger)',
    description: 'Relative humidity reached 94%, exceeding the safe 85-90% upper bound for ripe tomatoes. Risk of Botrytis cinerea fungal development.',
    recommended_action: 'Inspect for mould, engage auxiliary exhaust fans, and reduce incoming humidity intake.',
    recommendedAction: 'Inspect for mould, engage auxiliary exhaust fans, and reduce incoming humidity intake.',
    status: 'active',
    is_demo_data: true,
    timestamp: '15 mins ago',
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    isAcknowledged: false
  }
];

export const SEED_ALERTS = INITIAL_ALERTS;

export const INITIAL_TELEMETRY: SensorTelemetryPoint[] = [
  { time: '12:00', chamberA01Temp: 3.1, chamberA01Hum: 84, chamberB01Temp: 7.0, chamberB01Hum: 88, chamberB02Temp: 0.8, chamberB02Hum: 87 },
  { time: '13:00', chamberA01Temp: 3.2, chamberA01Hum: 85, chamberB01Temp: 7.1, chamberB01Hum: 89, chamberB02Temp: 0.6, chamberB02Hum: 87 },
  { time: '14:00', chamberA01Temp: 3.2, chamberA01Hum: 85, chamberB01Temp: 7.2, chamberB01Hum: 91, chamberB02Temp: 0.3, chamberB02Hum: 88 },
  { time: '15:00', chamberA01Temp: 3.3, chamberA01Hum: 86, chamberB01Temp: 7.4, chamberB01Hum: 93, chamberB02Temp: 0.0, chamberB02Hum: 88 },
  { time: '16:00', chamberA01Temp: 3.2, chamberA01Hum: 85, chamberB01Temp: 7.5, chamberB01Hum: 94, chamberB02Temp: -0.3, chamberB02Hum: 88 },
  { time: 'Now',   chamberA01Temp: 3.2, chamberA01Hum: 85, chamberB01Temp: 7.5, chamberB01Hum: 94, chamberB02Temp: -0.5, chamberB02Hum: 88 },
];

export const INITIAL_TELEMETRY_HISTORY = INITIAL_TELEMETRY;