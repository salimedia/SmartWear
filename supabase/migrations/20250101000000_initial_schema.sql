-- SmartWear Scanner Database Schema
-- This migration creates all necessary tables for the application

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table is already managed by Supabase Auth
-- We'll reference auth.users(id) in our tables

-- Scanned Items Table
CREATE TABLE IF NOT EXISTS public.scanned_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    fabric_type TEXT NOT NULL,
    quality_score INTEGER NOT NULL CHECK (quality_score >= 1 AND quality_score <= 10),
    brand TEXT,
    price TEXT,
    scan_mode TEXT NOT NULL CHECK (scan_mode IN ('camera', 'gallery', 'qr')),
    analysis_data JSONB NOT NULL DEFAULT '{}'::jsonb,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Care Tips Table
CREATE TABLE IF NOT EXISTS public.care_tips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    fabric_type TEXT NOT NULL,
    tip_text TEXT NOT NULL,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- User Reviews Table
CREATE TABLE IF NOT EXISTS public.user_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    item_id UUID NOT NULL REFERENCES public.scanned_items(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_scanned_items_user_id ON public.scanned_items(user_id);
CREATE INDEX IF NOT EXISTS idx_scanned_items_created_at ON public.scanned_items(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_scanned_items_fabric_type ON public.scanned_items(fabric_type);
CREATE INDEX IF NOT EXISTS idx_care_tips_fabric_type ON public.care_tips(fabric_type);
CREATE INDEX IF NOT EXISTS idx_user_reviews_user_id ON public.user_reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_user_reviews_item_id ON public.user_reviews(item_id);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE public.scanned_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.care_tips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_reviews ENABLE ROW LEVEL SECURITY;

-- Scanned Items Policies
-- Users can only read their own scanned items
CREATE POLICY "Users can view their own scanned items"
    ON public.scanned_items FOR SELECT
    USING (auth.uid() = user_id);

-- Users can insert their own scanned items
CREATE POLICY "Users can insert their own scanned items"
    ON public.scanned_items FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Users can update their own scanned items
CREATE POLICY "Users can update their own scanned items"
    ON public.scanned_items FOR UPDATE
    USING (auth.uid() = user_id);

-- Users can delete their own scanned items
CREATE POLICY "Users can delete their own scanned items"
    ON public.scanned_items FOR DELETE
    USING (auth.uid() = user_id);

-- Care Tips Policies (Read-only for all authenticated users)
CREATE POLICY "Anyone can view care tips"
    ON public.care_tips FOR SELECT
    TO authenticated
    USING (true);

-- User Reviews Policies
-- Users can view all reviews
CREATE POLICY "Users can view all reviews"
    ON public.user_reviews FOR SELECT
    TO authenticated
    USING (true);

-- Users can insert their own reviews
CREATE POLICY "Users can insert their own reviews"
    ON public.user_reviews FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Users can update their own reviews
CREATE POLICY "Users can update their own reviews"
    ON public.user_reviews FOR UPDATE
    USING (auth.uid() = user_id);

-- Users can delete their own reviews
CREATE POLICY "Users can delete their own reviews"
    ON public.user_reviews FOR DELETE
    USING (auth.uid() = user_id);

-- Create a function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc', NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_scanned_items_updated_at BEFORE UPDATE ON public.scanned_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_reviews_updated_at BEFORE UPDATE ON public.user_reviews
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample care tips
INSERT INTO public.care_tips (fabric_type, tip_text, category) VALUES
    ('Cotton', 'Machine wash in cold water to prevent shrinkage', 'washing'),
    ('Cotton', 'Tumble dry on low heat or air dry to maintain fabric integrity', 'drying'),
    ('Cotton', 'Iron while slightly damp for best results', 'ironing'),
    ('Silk', 'Hand wash in cold water with gentle detergent', 'washing'),
    ('Silk', 'Never wring; roll in towel to remove excess water', 'drying'),
    ('Silk', 'Iron on low heat on the reverse side', 'ironing'),
    ('Wool', 'Hand wash or use wool cycle with cold water', 'washing'),
    ('Wool', 'Lay flat to dry to prevent stretching', 'drying'),
    ('Wool', 'Store with cedar or lavender to prevent moths', 'storage'),
    ('Polyester', 'Machine wash in warm water', 'washing'),
    ('Polyester', 'Tumble dry on low heat', 'drying'),
    ('Polyester', 'Usually no ironing needed', 'ironing'),
    ('Denim', 'Wash inside out in cold water to preserve color', 'washing'),
    ('Denim', 'Air dry or tumble dry on low', 'drying'),
    ('Denim', 'Avoid washing too frequently to extend life', 'maintenance'),
    ('Leather', 'Wipe clean with damp cloth', 'cleaning'),
    ('Leather', 'Apply leather conditioner regularly', 'maintenance'),
    ('Leather', 'Store in cool, dry place away from sunlight', 'storage');

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
