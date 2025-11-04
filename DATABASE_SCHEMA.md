# SmartWear Scanner Database Schema

## Overview
This document describes the database schema for the SmartWear Scanner application, built on Supabase PostgreSQL.

## Tables

### 1. scanned_items
Stores all fabric scans performed by users with AI analysis results.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| fabric_type | TEXT | Type of fabric identified |
| quality_score | INTEGER | Quality rating (1-10) |
| brand | TEXT | Brand name (nullable) |
| price | TEXT | Estimated price range (nullable) |
| scan_mode | TEXT | Scan method: 'camera', 'gallery', or 'qr' |
| analysis_data | JSONB | Full AI analysis results |
| image_url | TEXT | URL to stored fabric image (nullable) |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

**Indexes:**
- `idx_scanned_items_user_id` on user_id
- `idx_scanned_items_created_at` on created_at (descending)
- `idx_scanned_items_fabric_type` on fabric_type

**RLS Policies:**
- Users can only view, insert, update, and delete their own items

### 2. care_tips
Contains fabric care instructions and recommendations.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| fabric_type | TEXT | Type of fabric |
| tip_text | TEXT | Care instruction text |
| category | TEXT | Category: 'washing', 'drying', 'ironing', 'storage', 'maintenance' |
| created_at | TIMESTAMP | Creation timestamp |

**Indexes:**
- `idx_care_tips_fabric_type` on fabric_type

**RLS Policies:**
- Read-only access for all authenticated users

### 3. user_reviews
Stores user reviews and ratings for scanned items.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| item_id | UUID | Foreign key to scanned_items |
| rating | INTEGER | Rating (1-5) |
| review_text | TEXT | Review content (nullable) |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

**Indexes:**
- `idx_user_reviews_user_id` on user_id
- `idx_user_reviews_item_id` on item_id

**RLS Policies:**
- All users can view reviews
- Users can only insert, update, and delete their own reviews

## Security

### Row Level Security (RLS)
All tables have RLS enabled to ensure data isolation and security:

- **scanned_items**: Users can only access their own scanned items
- **care_tips**: Public read access for authenticated users
- **user_reviews**: Users can view all reviews but only modify their own

### Authentication
User authentication is handled by Supabase Auth, which manages the `auth.users` table automatically.

## Migrations

To apply the schema to your Supabase project:

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Link to your project:
   ```bash
   supabase link --project-ref your-project-ref
   ```

3. Push migrations:
   ```bash
   supabase db push
   ```

Or manually run the SQL from `supabase/migrations/20250101000000_initial_schema.sql` in your Supabase SQL editor.

## Sample Data

The migration includes sample care tips for common fabric types:
- Cotton
- Silk
- Wool
- Polyester
- Denim
- Leather

Each fabric type has tips for washing, drying, ironing, storage, and maintenance.

## Future Enhancements

Potential schema additions:
- User preferences table
- Outfit combinations table
- Wardrobe organization tags
- Social sharing features
- Fabric history and analytics
