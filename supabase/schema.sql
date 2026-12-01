-- ============================================================================
-- FASALRAKSHA (फसल रक्षा) - COMPLETE DATABASE & AUTH SCHEMA
-- Post-Harvest Crop Protection & Cold-Storage Coordination System
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Supabase Auth integration)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY,
  role VARCHAR(20) NOT NULL CHECK (role IN ('farmer', 'operator', 'admin', 'judge')),
  full_name VARCHAR(150) NOT NULL,
  mobile_number VARCHAR(20),
  email VARCHAR(255),
  preferred_language VARCHAR(10) DEFAULT 'hi' CHECK (preferred_language IN ('hi', 'en')),
  account_status VARCHAR(20) DEFAULT 'active' CHECK (account_status IN ('active', 'suspended', 'deactivated')),
  mobile_verified BOOLEAN DEFAULT false,
  consent_version VARCHAR(20) DEFAULT 'v1.0',
  consent_given_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. FARMER PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.farmer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  village VARCHAR(100) NOT NULL,
  district VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL DEFAULT 'Bihar',
  farm_size NUMERIC(8,2),
  farm_size_unit VARCHAR(20) DEFAULT 'Acre' CHECK (farm_size_unit IN ('Acre', 'Hectare')),
  soil_type VARCHAR(50) DEFAULT 'Not sure' CHECK (soil_type IN ('Alluvial', 'Black', 'Red', 'Sandy', 'Loamy', 'Clay', 'Other', 'Not sure')),
  primary_crop VARCHAR(50) NOT NULL DEFAULT 'Tomato',
  fpo_name VARCHAR(150),
  alternate_contact VARCHAR(20),
  verification_status VARCHAR(30) DEFAULT 'mobile_verified' CHECK (verification_status IN ('mobile_verified', 'community_pending', 'community_verified')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT uq_farmer_profile UNIQUE (profile_id)
);

-- 3. OPERATOR PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.operator_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  designation VARCHAR(100) NOT NULL DEFAULT 'Manager' CHECK (designation IN ('Owner', 'Manager', 'Supervisor')),
  verification_status VARCHAR(30) DEFAULT 'draft' CHECK (verification_status IN ('draft', 'pending', 'verified', 'rejected', 'suspended')),
  verification_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT uq_operator_profile UNIQUE (profile_id)
);

-- 4. STORAGE FACILITIES TABLE
CREATE TABLE IF NOT EXISTS public.storage_facilities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  operator_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  name VARCHAR(200) NOT NULL,
  address TEXT NOT NULL,
  village VARCHAR(100),
  district VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL DEFAULT 'Bihar',
  distance_km NUMERIC(5,2) NOT NULL DEFAULT 8.0,
  crop_types TEXT[] NOT NULL DEFAULT ARRAY['Tomato', 'Potato', 'Mango'],
  price_per_kg_day NUMERIC(6,2) NOT NULL DEFAULT 1.50,
  total_capacity_kg NUMERIC(10,2) NOT NULL DEFAULT 50000,
  available_capacity_kg NUMERIC(10,2) NOT NULL DEFAULT 180,
  number_of_chambers INT NOT NULL DEFAULT 3,
  gst_number VARCHAR(50),
  website_url TEXT,
  operating_hours VARCHAR(100) DEFAULT '24/7 Gate Access',
  update_source VARCHAR(30) NOT NULL DEFAULT 'sensor_verified' CHECK (update_source IN ('sensor_verified', 'operator_updated', 'demo')),
  verification_status VARCHAR(30) DEFAULT 'verified' CHECK (verification_status IN ('draft', 'pending', 'verified', 'rejected', 'suspended')),
  last_updated_at TIMESTAMPTZ DEFAULT NOW(),
  status VARCHAR(30) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'filling_fast', 'full'))
);

-- 5. OPERATOR VERIFICATION REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.operator_verification_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  operator_profile_id UUID NOT NULL REFERENCES public.operator_profiles(id) ON DELETE CASCADE,
  facility_id UUID REFERENCES public.storage_facilities(id) ON DELETE SET NULL,
  document_url TEXT,
  verification_method VARCHAR(30) NOT NULL DEFAULT 'document' CHECK (verification_method IN ('document', 'manual_review', 'demo')),
  status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMPTZ,
  rejection_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CONSENT RECORDS TABLE (GDPR / DPDP compliance)
CREATE TABLE IF NOT EXISTS public.consent_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  consent_type VARCHAR(50) NOT NULL CHECK (consent_type IN ('general_service', 'crop_guidance_storage', 'optional_farm_data', 'marketing')),
  consent_text_version VARCHAR(20) NOT NULL DEFAULT 'v1.0',
  granted BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  withdrawn_at TIMESTAMPTZ
);

-- 7. CROP BATCHES TABLE
CREATE TABLE IF NOT EXISTS public.crop_batches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  farmer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  crop_type VARCHAR(50) NOT NULL,
  quantity_kg NUMERIC(10,2) NOT NULL,
  harvest_time TIMESTAMPTZ NOT NULL,
  notes TEXT,
  status VARCHAR(30) NOT NULL DEFAULT 'assessed' CHECK (status IN ('draft', 'assessed', 'booking_pending', 'confirmed', 'completed', 'sold')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. CROP SCANS TABLE
CREATE TABLE IF NOT EXISTS public.crop_scans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id UUID NOT NULL REFERENCES public.crop_batches(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  detected_issue VARCHAR(200) NOT NULL,
  risk_level VARCHAR(20) NOT NULL CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  confidence NUMERIC(5,2) NOT NULL,
  safe_window_hours_min INT NOT NULL,
  safe_window_hours_max INT NOT NULL,
  potential_loss_inr NUMERIC(10,2) NOT NULL,
  protected_value_inr NUMERIC(10,2) NOT NULL,
  is_demo_data BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. STORAGE CHAMBERS TABLE
CREATE TABLE IF NOT EXISTS public.storage_chambers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  facility_id UUID NOT NULL REFERENCES public.storage_facilities(id) ON DELETE CASCADE,
  chamber_code VARCHAR(50) NOT NULL,
  crop_type VARCHAR(50) NOT NULL,
  capacity_kg NUMERIC(10,2) NOT NULL,
  occupied_kg NUMERIC(10,2) NOT NULL,
  temperature_c NUMERIC(4,1) NOT NULL,
  humidity_percent NUMERIC(4,1) NOT NULL,
  spoilage_risk_percent NUMERIC(4,1) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'optimal' CHECK (status IN ('optimal', 'warning', 'high_risk', 'critical')),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. SENSOR READINGS TABLE (IoT Telemetry)
CREATE TABLE IF NOT EXISTS public.sensor_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chamber_id UUID NOT NULL REFERENCES public.storage_chambers(id) ON DELETE CASCADE,
  temperature_c NUMERIC(4,1) NOT NULL,
  humidity_percent NUMERIC(4,1) NOT NULL,
  moisture_percent NUMERIC(4,1) NOT NULL DEFAULT 85.0,
  source VARCHAR(20) NOT NULL DEFAULT 'esp32' CHECK (source IN ('esp32', 'simulated')),
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id UUID REFERENCES public.crop_batches(id) ON DELETE SET NULL,
  facility_id UUID NOT NULL REFERENCES public.storage_facilities(id) ON DELETE CASCADE,
  farmer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  quantity_kg NUMERIC(10,2) NOT NULL,
  days INT NOT NULL,
  arrival_time VARCHAR(100) NOT NULL,
  estimated_cost_inr NUMERIC(10,2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'rejected', 'cancelled', 'completed')),
  booking_code VARCHAR(20) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. ALERTS TABLE
CREATE TABLE IF NOT EXISTS public.alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chamber_id UUID NOT NULL REFERENCES public.storage_chambers(id) ON DELETE CASCADE,
  severity VARCHAR(20) NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  recommended_action TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'acknowledged', 'resolved')),
  is_demo_data BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- 13. RECOMMENDATIONS TABLE
CREATE TABLE IF NOT EXISTS public.recommendations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id UUID NOT NULL REFERENCES public.crop_batches(id) ON DELETE CASCADE,
  priority INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  expected_benefit VARCHAR(255) NOT NULL,
  action_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farmer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.operator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.storage_facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.operator_verification_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consent_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.storage_chambers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sensor_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recommendations ENABLE ROW LEVEL SECURITY;

-- Profiles: Users manage their own profile
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id OR role = 'judge');
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Farmer profiles: Farmers read/write their own profile
CREATE POLICY "Farmers manage own farmer profile" ON public.farmer_profiles FOR ALL USING (profile_id = auth.uid());

-- Operator profiles: Operators manage their own profile
CREATE POLICY "Operators manage own operator profile" ON public.operator_profiles FOR ALL USING (profile_id = auth.uid());

-- Storage Facilities: Verified facilities are public read; Operators manage their own facility
CREATE POLICY "Public read verified facilities" ON public.storage_facilities FOR SELECT USING (verification_status = 'verified' OR operator_id = auth.uid());
CREATE POLICY "Operators manage own facility" ON public.storage_facilities FOR ALL USING (operator_id = auth.uid());

-- Crop Batches & Scans: Farmers manage their own
CREATE POLICY "Farmers manage own batches" ON public.crop_batches FOR ALL USING (farmer_id = auth.uid());
CREATE POLICY "Farmers manage own scans" ON public.crop_scans FOR ALL USING (batch_id IN (SELECT id FROM public.crop_batches WHERE farmer_id = auth.uid()));
CREATE POLICY "Farmers read recommendations" ON public.recommendations FOR SELECT USING (batch_id IN (SELECT id FROM public.crop_batches WHERE farmer_id = auth.uid()));

-- Bookings: Farmers access their bookings; Operators access facility bookings
CREATE POLICY "Farmers manage own bookings" ON public.bookings FOR ALL USING (farmer_id = auth.uid());
CREATE POLICY "Operators manage facility bookings" ON public.bookings FOR ALL USING (facility_id IN (SELECT id FROM public.storage_facilities WHERE operator_id = auth.uid()));

-- Storage Chambers & Alerts: Public read chambers; Operators manage alerts
CREATE POLICY "Public read chambers" ON public.storage_chambers FOR SELECT USING (true);
CREATE POLICY "Operators manage alerts" ON public.alerts FOR ALL USING (chamber_id IN (SELECT sc.id FROM public.storage_chambers sc JOIN public.storage_facilities sf ON sc.facility_id = sf.id WHERE sf.operator_id = auth.uid()));

-- ============================================================================
-- PRIVATE STORAGE BUCKETS
-- ============================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('crop-images', 'crop-images', false), ('verification-documents', 'verification-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: Authenticated users upload to private buckets
CREATE POLICY "Authenticated users upload crop images" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'crop-images' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users upload verification docs" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'verification-documents' AND auth.role() = 'authenticated');