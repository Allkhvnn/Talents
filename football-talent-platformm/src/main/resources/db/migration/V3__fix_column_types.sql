-- Fix all string columns in player_profiles that may have been
-- created as bytea by Hibernate before Flyway took control.
-- The USING clause safely recasts bytea → text → varchar.
-- If the column is already varchar, this is a harmless no-op.

ALTER TABLE player_profiles
    ALTER COLUMN nationality   TYPE VARCHAR(100) USING nationality::text,
    ALTER COLUMN first_name    TYPE VARCHAR(100) USING first_name::text,
    ALTER COLUMN last_name     TYPE VARCHAR(100) USING last_name::text,
    ALTER COLUMN current_club  TYPE VARCHAR(255) USING current_club::text,
    ALTER COLUMN bio           TYPE TEXT         USING bio::text,
    ALTER COLUMN video_url     TYPE VARCHAR(500) USING video_url::text,
    ALTER COLUMN photo_url     TYPE VARCHAR(500) USING photo_url::text,
    ALTER COLUMN position      TYPE VARCHAR(20)  USING position::text,
    ALTER COLUMN preferred_foot TYPE VARCHAR(10) USING preferred_foot::text;
