export interface FabricAnalysis {
  fabricType: string;
  qualityScore: number;
  brand?: string;
  price?: string;
  careInstructions: string[];
  durability: string;
  comfort: string;
  chemicalTreatments?: string[];
  recommendations: string[];
}

export interface ScannedItem {
  id: string;
  user_id: string;
  fabric_type: string;
  quality_score: number;
  brand?: string | null;
  price?: string | null;
  scan_mode: 'camera' | 'gallery' | 'qr';
  analysis_data: FabricAnalysis;
  created_at: string;
  image_url?: string;
}

export interface CareTip {
  id: string;
  fabric_type: string;
  tip_text: string;
  category: string;
}

export interface UserReview {
  id: string;
  user_id: string;
  item_id: string;
  rating: number;
  review_text?: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}

export type ScanMode = 'camera' | 'gallery' | 'qr';

export interface AnalysisRequest {
  image: string;
  scanMode: ScanMode;
}

export interface AnalysisResponse {
  success: boolean;
  data?: FabricAnalysis;
  error?: string;
}
