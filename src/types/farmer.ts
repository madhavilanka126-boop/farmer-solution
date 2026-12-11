export type Language = 'en' | 'te';

export type ScreenId =
  | 'welcome'
  | 'register'
  | 'dashboard'
  | 'crop-recommendation'
  | 'market-prices'
  | 'disease-detection'
  | 'protection'
  | 'chatbot'
  | 'weather'
  | 'schemes'
  | 'profile';

export type ProtectionTab = 'pest' | 'animal-bird';

export interface LocalizedText {
  en: string;
  te: string;
}

export interface FarmerProfile {
  id: string;
  fullName: string;
  phone: string;
  state: string;
  district: string;
  village: string;
  farmSizeAcres: string;
  soilType: string;
  irrigationType: string;
  primaryCrops: string[];
  preferredLanguage: Language;
  isDemoAccount?: boolean;
}

export interface CropOption {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
}

export interface CropRecommendationInput {
  state: string;
  district: string;
  soilType: string;
  season: 'kharif' | 'rabi' | 'zaid';
  waterAvailability: 'high' | 'medium' | 'low';
  farmSizeAcres: string;
}

export interface CropRecommendationResult {
  id: string;
  cropName: LocalizedText;
  suitability: LocalizedText;
  sowingWindow: LocalizedText;
  durationDays: string;
  waterNeed: LocalizedText;
  fertilizerTip: LocalizedText;
  expectedYieldDemo: LocalizedText;
  rationale: LocalizedText;
}

export interface MarketPriceEntry {
  id: string;
  cropId: string;
  cropName: LocalizedText;
  state: string;
  mandi: LocalizedText;
  unit: LocalizedText;
  minPrice: number;
  modalPrice: number;
  maxPrice: number;
  trend: 'up' | 'down' | 'stable';
  sampleDate: string;
}

export interface DiseaseAnalysisResult {
  id: string;
  cropId: string;
  cropName: LocalizedText;
  conditionName: LocalizedText;
  severity: LocalizedText;
  symptoms: LocalizedText;
  organicTreatment: LocalizedText;
  recommendedCare: LocalizedText;
  preventionSteps: LocalizedText[];
}

export interface ProtectionMethod {
  id: string;
  category: ProtectionTab;
  targetName: LocalizedText;
  affectedCrops: string[];
  methodTitle: LocalizedText;
  costLevel: LocalizedText;
  summary: LocalizedText;
  steps: LocalizedText[];
}

export interface ChatMessage {
  id: string;
  sender: 'farmer' | 'assistant';
  text: string;
  timestamp: string;
  isDemoNote?: boolean;
}

export interface WeatherDay {
  dayIndex: number;
  dayLabel: LocalizedText;
  dateLabel: string;
  condition: 'sunny' | 'partly-cloudy' | 'rain' | 'breezy';
  conditionLabel: LocalizedText;
  tempHighC: number;
  tempLowC: number;
  rainChancePct: number;
  humidityPct: number;
  windKmh: number;
  advisory: LocalizedText;
}

export interface GovtScheme {
  id: string;
  name: LocalizedText;
  scope: 'central' | 'state';
  stateTag?: string;
  benefitSummary: LocalizedText;
  eligibility: LocalizedText;
  documents: LocalizedText[];
  officialPortalLabel: string;
}
