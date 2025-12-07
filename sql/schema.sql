-- Kid Connect Database Schema (PostgreSQL)
-- Copy and paste this into Supabase SQL Editor to set up tables

-- Profiles table (users/kids)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT UNIQUE,
  name TEXT NOT NULL,
  country TEXT,
  age INTEGER,
  bio TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Meetings table
CREATE TABLE IF NOT EXISTS meetings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  with_profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('zoom', 'tencent')),
  meeting_code TEXT NOT NULL,
  scheduled_at TIMESTAMP NOT NULL,
  note TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Add indexes for performance
CREATE INDEX idx_meetings_created_by ON meetings(created_by);
CREATE INDEX idx_meetings_with_profile ON meetings(with_profile_id);
CREATE INDEX idx_meetings_scheduled_at ON meetings(scheduled_at);

-- Enable RLS (Row Level Security) - optional but recommended
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE meetings ENABLE ROW LEVEL SECURITY;

-- Sample data (optional - delete after testing)
INSERT INTO profiles (user_id, name, country, age, bio) VALUES
  ('user_alice', 'Alice Chen', 'Canada', 12, 'Loves hockey and drawing.'),
  ('user_wei', 'Wei Zhang', 'China', 13, 'Enjoys reading and soccer.'),
  ('user_sam', 'Sam Lee', 'Canada', 11, 'Plays piano and likes math.');
