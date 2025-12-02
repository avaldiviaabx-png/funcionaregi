/*
  # Create User Preferences Table for Theme Customization

  1. New Tables
    - `user_preferences`
      - `id` (uuid, primary key)
      - `user_id` (uuid, unique) - Reference to authenticated user
      - `primary_color` (text) - Main theme color in hex format
      - `secondary_color` (text) - Secondary theme color in hex format
      - `accent_color` (text) - Accent color for highlights
      - `background_image_url` (text, nullable) - URL to user's background image in Supabase Storage
      - `background_opacity` (integer) - Opacity level for background overlay (0-100)
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `user_preferences` table
    - Add policies for authenticated users to:
      - View only their own preferences
      - Insert only their own preferences
      - Update only their own preferences
      - Delete only their own preferences

  3. Default Values
    - primary_color: '#10b981' (emerald-500)
    - secondary_color: '#06b6d4' (cyan-500)
    - accent_color: '#3b82f6' (blue-500)
    - background_opacity: 95
    - Timestamps: now()
*/

-- Create user_preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE NOT NULL,
  primary_color text DEFAULT '#10b981',
  secondary_color text DEFAULT '#06b6d4',
  accent_color text DEFAULT '#3b82f6',
  background_image_url text,
  background_opacity integer DEFAULT 95 CHECK (background_opacity BETWEEN 0 AND 100),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own preferences"
  ON user_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own preferences"
  ON user_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences"
  ON user_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own preferences"
  ON user_preferences FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_user_preferences_user_id ON user_preferences(user_id);

-- Create storage bucket for background images
INSERT INTO storage.buckets (id, name, public)
VALUES ('user-backgrounds', 'user-backgrounds', false)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies for background images
CREATE POLICY "Users can upload own background images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'user-backgrounds' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can view own background images"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'user-backgrounds' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update own background images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'user-backgrounds' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own background images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'user-backgrounds' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );