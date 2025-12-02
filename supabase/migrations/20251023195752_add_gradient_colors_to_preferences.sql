/*
  # Add Gradient Background Colors to User Preferences

  1. Changes
    - Add `gradient_start` column to `user_preferences` table
      - Stores the starting color of the background gradient
      - Defaults to '#0f172a' (slate-900)
    - Add `gradient_middle` column to `user_preferences` table
      - Stores the middle color of the background gradient
      - Defaults to '#1e293b' (slate-800)
    - Add `gradient_end` column to `user_preferences` table
      - Stores the ending color of the background gradient
      - Defaults to '#0f172a' (slate-900)
    - Add `gradient_direction` column to `user_preferences` table
      - Stores the CSS gradient direction
      - Defaults to 'to bottom right'
      - Common values: 'to bottom right', 'to right', 'to bottom', 'to top right'

  2. Purpose
    - Allows users to fully customize the background gradient of the application
    - Replaces hardcoded gradient colors with user-configurable options
    - Provides complete control over the visual theme of the app

  3. Security
    - Maintains existing RLS policies on user_preferences table
    - No additional security changes needed as columns inherit table policies
*/

-- Add gradient_start column
ALTER TABLE user_preferences 
ADD COLUMN IF NOT EXISTS gradient_start text DEFAULT '#0f172a';

-- Add gradient_middle column
ALTER TABLE user_preferences 
ADD COLUMN IF NOT EXISTS gradient_middle text DEFAULT '#1e293b';

-- Add gradient_end column
ALTER TABLE user_preferences 
ADD COLUMN IF NOT EXISTS gradient_end text DEFAULT '#0f172a';

-- Add gradient_direction column
ALTER TABLE user_preferences 
ADD COLUMN IF NOT EXISTS gradient_direction text DEFAULT 'to bottom right';
