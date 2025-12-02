/*
  # Add Avatar and Display Name to User Preferences

  1. Changes
    - Add `avatar_url` column to `user_preferences` table
      - Stores the URL of the user's profile picture in Supabase Storage
      - Nullable to allow users without profile pictures
    - Add `display_name` column to `user_preferences` table
      - Stores the user's preferred display name
      - Defaults to email username if not set
      - Nullable initially

  2. Storage Configuration
    - Create public bucket 'avatars' for storing profile pictures
    - Set up RLS policies to allow:
      - Anyone to view avatars (public read)
      - Only authenticated users to upload their own avatars
      - Only owners to update/delete their avatars

  3. Security
    - Maintains existing RLS policies on user_preferences table
    - Adds storage policies for secure avatar management
    - Ensures users can only modify their own avatars
*/

-- Add avatar_url column to user_preferences
ALTER TABLE user_preferences 
ADD COLUMN IF NOT EXISTS avatar_url text;

-- Add display_name column to user_preferences
ALTER TABLE user_preferences 
ADD COLUMN IF NOT EXISTS display_name text;

-- Create storage bucket for avatars (public for viewing)
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policy: Anyone can view avatars (public read)
CREATE POLICY "Public avatars are viewable by anyone"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'avatars');

-- Storage policy: Authenticated users can upload their own avatars
CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'avatars' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- Storage policy: Users can update their own avatars
CREATE POLICY "Users can update their own avatar"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'avatars' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- Storage policy: Users can delete their own avatars
CREATE POLICY "Users can delete their own avatar"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'avatars' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );
