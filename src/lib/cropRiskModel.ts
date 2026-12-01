import { CropType, RiskLevel, CropBatch } from '../types';

export interface CropAnalysisInput {
  cropType: CropType;
  quantityKg: number;
  imagePreset?: 'healthyTomato' | 'spoiledTomato' | 'potatoBatch' | 'custom';
  imageUrl?: string;
  notes?: string;
  farmerId: string;
  farmerName: string;
}

export function analyzeCropPostHarvest(input: CropAnalysisInput): CropBatch {
  const { cropType, quantityKg, imagePreset = 'spoiledTomato', notes = '', farmerId, farmerName } = input;
  const now = new Date();
  
  // Base rates in INR per kg for price modeling
  const baseRatePerKg: Record<CropType, number> = {
    Tomato: 40,
    Potato: 15,
    Mango: 70,
    Apple: 120,
    Other: 35
  };

  const currentPricePerKg = baseRatePerKg[cropType] || 35;
  const initialValue = quantityKg * currentPricePerKg;

  // Preset or simulated vision analysis
  if (imagePreset === 'spoiledTomato' || (cropType === 'Tomato' && notes.toLowerCase().includes('dark') || notes.toLowerCase().includes('spot') || notes.toLowerCase().includes('rain') || notes.toLowerCase().includes('खराब') || notes.toLowerCase().includes('धब्बे'))) {
    const potentialLoss = Math.round(initialValue * 0.40); // 40% loss if untreated (₹1600 on ₹4000)
    const valueProtected = Math.round(potentialLoss * 0.84375); // ₹1350 protected
    
    return {
      id: `batch-${Date.now()}`,
      farmerId,
      farmerName,
      cropType: 'Tomato',
      quantityKg,
      harvestTimestamp: now.toISOString(),
      imageUrl: input.imageUrl || '/demo-crops/spoiled-tomato.svg',
      conditionNotes: notes || 'Morning harvest, heat buildup observed in field crates.',
      detectedIssue: 'Early spoilage / possible fungal damage',
      riskLevel: 'High' as RiskLevel,
      confidencePercent: 89,
      safeWindowHoursMin: 24,
      safeWindowHoursMax: 36,
      potentialLossInr: potentialLoss,
      valueProtectedInr: valueProtected,
      expectedValueTodayInr: initialValue,
      expectedValueTomorrowInr: Math.round(initialValue * 0.80), // ₹3200
      expectedValue48hInr: Math.round(initialValue * 0.575),     // ₹2300
      isDemo: true,
      createdAt: now.toISOString(),
      bookingStatus: 'Pending',
      lastActionSummary: 'Analysis complete. Urgent action required within 24–36 hrs.'
    };
  }

  if (imagePreset === 'healthyTomato') {
    const potentialLoss = Math.round(initialValue * 0.08);
    const valueProtected = Math.round(initialValue * 0.92);

    return {
      id: `batch-${Date.now()}`,
      farmerId,
      farmerName,
      cropType: 'Tomato',
      quantityKg,
      harvestTimestamp: now.toISOString(),
      imageUrl: input.imageUrl || '/demo-crops/healthy-tomato.svg',
      conditionNotes: notes || 'Freshly picked, firm texture, no visible defects.',
      detectedIssue: 'Healthy crop / optimal harvest maturity',
      riskLevel: 'Low' as RiskLevel,
      confidencePercent: 94,
      safeWindowHoursMin: 72,
      safeWindowHoursMax: 96,
      potentialLossInr: potentialLoss,
      valueProtectedInr: valueProtected,
      expectedValueTodayInr: initialValue,
      expectedValueTomorrowInr: Math.round(initialValue * 0.96),
      expectedValue48hInr: Math.round(initialValue * 0.90),
      isDemo: true,
      createdAt: now.toISOString(),
      lastActionSummary: 'Healthy harvest. Safe for direct sale or standard storage.'
    };
  }

  if (imagePreset === 'potatoBatch' || cropType === 'Potato') {
    const potentialLoss = Math.round(initialValue * 0.05);
    const valueProtected = Math.round(initialValue * 0.95);

    return {
      id: `batch-${Date.now()}`,
      farmerId,
      farmerName,
      cropType: 'Potato',
      quantityKg,
      harvestTimestamp: now.toISOString(),
      imageUrl: input.imageUrl || '/demo-crops/potato-batch.svg',
      conditionNotes: notes || 'Cured batch, skin set intact, dry storage condition.',
      detectedIssue: 'Healthy cured batch / low moisture loss',
      riskLevel: 'Low' as RiskLevel,
      confidencePercent: 95,
      safeWindowHoursMin: 120,
      safeWindowHoursMax: 180,
      potentialLossInr: potentialLoss,
      valueProtectedInr: valueProtected,
      expectedValueTodayInr: initialValue,
      expectedValueTomorrowInr: Math.round(initialValue * 0.99),
      expectedValue48hInr: Math.round(initialValue * 0.97),
      isDemo: true,
      createdAt: now.toISOString(),
      lastActionSummary: 'Safe for extended medium-term cold storage.'
    };
  }

  // Default heuristic for custom crops (Apple, Mango, etc.)
  const potentialLoss = Math.round(initialValue * 0.25);
  const valueProtected = Math.round(initialValue * 0.75);

  return {
    id: `batch-${Date.now()}`,
    farmerId,
    farmerName,
    cropType,
    quantityKg,
    harvestTimestamp: now.toISOString(),
    imageUrl: input.imageUrl || '/demo-crops/healthy-tomato.svg',
    conditionNotes: notes || 'Assessed through mobile field scan.',
    detectedIssue: 'Moderate post-harvest heat vulnerability',
    riskLevel: 'Moderate' as RiskLevel,
    confidencePercent: 82,
    safeWindowHoursMin: 48,
    safeWindowHoursMax: 72,
    potentialLossInr: potentialLoss,
    valueProtectedInr: valueProtected,
    expectedValueTodayInr: initialValue,
    expectedValueTomorrowInr: Math.round(initialValue * 0.88),
    expectedValue48hInr: Math.round(initialValue * 0.75),
    isDemo: true,
    createdAt: now.toISOString(),
    lastActionSummary: 'Pre-cooling recommended within 48 hours.'
  };
}
