-- Remove user dependency from player_profiles
ALTER TABLE player_profiles DROP CONSTRAINT IF EXISTS player_profiles_user_id_fkey;
ALTER TABLE player_profiles DROP COLUMN IF EXISTS user_id;

-- Add public token (generated per row; existing rows get a random UUID)
ALTER TABLE player_profiles
    ADD COLUMN IF NOT EXISTS public_token UUID NOT NULL DEFAULT gen_random_uuid();

CREATE UNIQUE INDEX IF NOT EXISTS idx_player_profiles_public_token
    ON player_profiles(public_token);

-- Track which scout/club created the profile (nullable)
ALTER TABLE player_profiles
    ADD COLUMN IF NOT EXISTS created_by BIGINT REFERENCES users(id) ON DELETE SET NULL;
