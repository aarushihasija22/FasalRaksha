-- ============================================================================
-- FASALRAKSHA (फसल रक्षा) - SEED DATA FOR DEMO & TESTING
-- ============================================================================

-- 1. SEED PROFILES
INSERT INTO public.profiles (id, role, full_name, mobile_number, email, preferred_language, account_status, mobile_verified, consent_version, consent_given_at)
VALUES 
  ('11111111-1111-1111-1111-111111111111', 'farmer', 'Sunita Devi (सुनीता देवी)', '+91 98765 43210', 'sunita.farmer@fasalraksha.in', 'hi', 'active', true, 'v1.0', NOW()),
  ('22222222-2222-2222-2222-222222222222', 'operator', 'Ramesh Patel (रमेश पटेल)', '+91 94310 22345', 'ramesh.greenfresh@fasalraksha.in', 'hi', 'active', true, 'v1.0', NOW())
ON CONFLICT (id) DO UPDATE SET full_name = EXCLUDED.full_name, role = EXCLUDED.role;

-- 2. SEED FARMER PROFILE (Sunita Devi)
INSERT INTO public.farmer_profiles (profile_id, village, district, state, farm_size, farm_size_unit, soil_type, primary_crop, fpo_name, alternate_contact, verification_status)
VALUES 
  ('11111111-1111-1111-1111-111111111111', 'Rampur', 'Samastipur', 'Bihar', 2.5, 'Acre', 'Alluvial', 'Tomato', 'Samastipur Kisan Samriddhi FPO', '+91 98765 43211', 'mobile_verified')
ON CONFLICT (profile_id) DO NOTHING;

-- 3. SEED OPERATOR PROFILE (Ramesh Patel)
INSERT INTO public.operator_profiles (profile_id, designation, verification_status, verification_notes)
VALUES 
  ('22222222-2222-2222-2222-222222222222', 'Manager', 'verified', 'Facility verified by District Horticulture Office')
ON CONFLICT (profile_id) DO NOTHING;

-- 4. SEED CONSENT RECORDS
INSERT INTO public.consent_records (profile_id, consent_type, consent_text_version, granted)
VALUES 
  ('11111111-1111-1111-1111-111111111111', 'crop_guidance_storage', 'v1.0', true),
  ('11111111-1111-1111-1111-111111111111', 'optional_farm_data', 'v1.0', true),
  ('22222222-2222-2222-2222-222222222222', 'general_service', 'v1.0', true)
ON CONFLICT DO NOTHING;

-- 5. SEED STORAGE FACILITIES
INSERT INTO public.storage_facilities (id, operator_id, name, address, village, district, state, distance_km, crop_types, price_per_kg_day, total_capacity_kg, available_capacity_kg, number_of_chambers, update_source, verification_status, status)
VALUES 
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', 'GreenFresh Cold Store (ग्रीनफ्रेश कोल्ड स्टोर)', 'Plot 12, Agri Corridor Road, Samastipur Rural', 'Samastipur Rural', 'Samastipur', 'Bihar', 8.0, ARRAY['Tomato', 'Potato', 'Mango', 'Apple'], 1.50, 50000, 180, 3, 'sensor_verified', 'verified', 'available'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'Krishi Storage Centre (कृषि भंडारण केंद्र)', 'NH-28 Bypass, Near Kisan Mandi, Samastipur', 'Kisan Mandi', 'Samastipur', 'Bihar', 14.0, ARRAY['Tomato', 'Potato', 'Mango'], 1.20, 35000, 120, 2, 'operator_updated', 'verified', 'filling_fast'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 'District Agri Hub (जिला कृषि हब)', 'Industrial Area Phase 2, Darbhanga Road', 'Industrial Phase 2', 'Samastipur', 'Bihar', 22.0, ARRAY['Tomato', 'Apple', 'Mango', 'Potato'], 1.00, 80000, 0, 4, 'sensor_verified', 'verified', 'full')
ON CONFLICT (id) DO NOTHING;

-- 6. SEED STORAGE CHAMBERS
INSERT INTO public.storage_chambers (id, facility_id, chamber_code, crop_type, capacity_kg, occupied_kg, temperature_c, humidity_percent, spoilage_risk_percent, status)
VALUES 
  ('10000000-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Chamber A-01', 'Potato', 25000, 21000, 3.2, 85.0, 8.0, 'optimal'),
  ('10000000-0000-0000-0000-000000000002', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Chamber B-01', 'Tomato', 15000, 14820, 7.5, 94.0, 67.0, 'high_risk'),
  ('10000000-0000-0000-0000-000000000003', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Chamber B-02', 'Apple', 10000, 9200, -0.5, 88.0, 92.0, 'critical')
ON CONFLICT (id) DO NOTHING;

-- 7. SEED CROP BATCH & SCAN (Sunita Devi's 100 kg tomato batch)
INSERT INTO public.crop_batches (id, farmer_id, crop_type, quantity_kg, harvest_time, notes, status)
VALUES 
  ('20000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Tomato', 100.0, NOW() - INTERVAL '4 hours', 'Morning harvest, heat buildup observed in field crates.', 'assessed'),
  ('20000000-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Potato', 450.0, NOW() - INTERVAL '48 hours', 'Cured harvest batch stored in dry shed.', 'completed')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.crop_scans (id, batch_id, image_url, detected_issue, risk_level, confidence, safe_window_hours_min, safe_window_hours_max, potential_loss_inr, protected_value_inr, is_demo_data)
VALUES 
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', '/demo-crops/spoiled-tomato.svg', 'Early spoilage / possible fungal damage', 'high', 89.0, 24, 36, 1600.0, 1350.0, true),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', '/demo-crops/potato-batch.svg', 'Healthy batch / optimal moisture retention', 'low', 95.0, 120, 180, 300.0, 4200.0, true)
ON CONFLICT (id) DO NOTHING;

-- 8. SEED RECOMMENDATIONS
INSERT INTO public.recommendations (id, batch_id, priority, title, description, expected_benefit, action_type)
VALUES 
  ('rec-sunita-1', '20000000-0000-0000-0000-000000000001', 1, 'खराब टमाटर तुरंत अलग करें', 'संक्रमित टमाटर बाकी 100 किग्रा फसल को भी खराब कर देंगे। अभी छांट लें।', 'संक्रमण फैलाव रोकथाम', 'sorting'),
  ('rec-sunita-2', '20000000-0000-0000-0000-000000000001', 2, 'पास का शीतगृह आरक्षित करें', 'ग्रीनफ्रेश कोल्ड स्टोर (8 किमी) में 180 किग्रा जगह उपलब्ध है। 60 किग्रा तुरंत सुरक्षित करें।', '₹1,350 मूल्य संरक्षण', 'storage_booking'),
  ('rec-sunita-3', '20000000-0000-0000-0000-000000000001', 3, 'शेष स्वस्थ उपज 24 घंटे में बेचें', 'मंडी में तुरंत बेचकर ₹40/किग्रा का पूरा मूल्य प्राप्त करें।', 'ताजा भाव प्राप्ति', 'market_sale')
ON CONFLICT (id) DO NOTHING;

-- 9. SEED BOOKING (GF-1042)
INSERT INTO public.bookings (id, batch_id, facility_id, farmer_id, quantity_kg, days, arrival_time, estimated_cost_inr, status, booking_code)
VALUES 
  ('40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 60.0, 2, 'Today, 6:00 PM', 180.0, 'pending', 'GF-1042')
ON CONFLICT (id) DO NOTHING;

-- 10. SEED ALERTS
INSERT INTO public.alerts (id, chamber_id, severity, title, description, recommended_action, status, is_demo_data)
VALUES 
  ('50000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000003', 'critical', 'B-02 Apple temperature is -0.5°C (Freezing hazard)', 'Chamber temperature dropped below critical freezing threshold (-0.5°C). Apples risk cellular freezing and tissue collapse.', 'Raise setpoint to 0.5°C immediately and check evaporator defrost cycle.', 'active', true),
  ('50000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'high', 'B-01 Tomato humidity is 94% (Condensation & mould danger)', 'Relative humidity reached 94%, exceeding safe limits for ripe tomatoes. Risk of Botrytis mould outbreak.', 'Inspect for mould, engage auxiliary exhaust fans, and reduce incoming humidity.', 'active', true)
ON CONFLICT (id) DO NOTHING;