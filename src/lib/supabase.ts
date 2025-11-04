import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Using mock mode.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          created_at?: string;
        };
      };
      scanned_items: {
        Row: {
          id: string;
          user_id: string;
          fabric_type: string;
          quality_score: number;
          brand: string | null;
          price: string | null;
          scan_mode: string;
          analysis_data: any;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          fabric_type: string;
          quality_score: number;
          brand?: string | null;
          price?: string | null;
          scan_mode: string;
          analysis_data?: any;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          fabric_type?: string;
          quality_score?: number;
          brand?: string | null;
          price?: string | null;
          scan_mode?: string;
          analysis_data?: any;
          created_at?: string;
        };
      };
      care_tips: {
        Row: {
          id: string;
          fabric_type: string;
          tip_text: string;
          category: string;
        };
        Insert: {
          id?: string;
          fabric_type: string;
          tip_text: string;
          category: string;
        };
        Update: {
          id?: string;
          fabric_type?: string;
          tip_text?: string;
          category?: string;
        };
      };
      user_reviews: {
        Row: {
          id: string;
          user_id: string;
          item_id: string;
          rating: number;
          review_text: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          item_id: string;
          rating: number;
          review_text?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          item_id?: string;
          rating?: number;
          review_text?: string | null;
          created_at?: string;
        };
      };
    };
  };
};
