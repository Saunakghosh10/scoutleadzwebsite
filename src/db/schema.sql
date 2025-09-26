-- Drop tables in reverse dependency order to avoid foreign key issues
DROP TABLE IF EXISTS referrals CASCADE;
DROP TABLE IF EXISTS requirements CASCADE;
DROP TABLE IF EXISTS leads CASCADE;
DROP TABLE IF EXISTS business_details CASCADE;
DROP TABLE IF EXISTS user_goals CASCADE;
DROP TABLE IF EXISTS otp_verifications CASCADE;
DROP TABLE IF EXISTS profile_status CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Users table with combined fields from both systems (without password)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  number TEXT UNIQUE,            -- Added for bot compatibility
  name VARCHAR(255),             -- Original field
  first_name TEXT,               -- Bot field
  last_name TEXT,                -- Bot field
  email VARCHAR(255) UNIQUE,     -- Original field
  phone_number VARCHAR(20),      -- Original field
  company_name TEXT,             -- Bot field
  website TEXT,                  -- Bot field
  user_type VARCHAR(20) CHECK (user_type IN ('client', 'vendor')),
  designation TEXT,              -- Bot field
  
  -- AI fields from bot
  offerings TEXT,
  ai_extracted_offerings TEXT,
  off_ai_summary TEXT,
  requirement_description TEXT,
  ai_extracted_requirements TEXT,
  req_ai_summary TEXT,
  industry TEXT,
  budget TEXT,
  
  -- User state fields
  current_field TEXT,
  current_state TEXT,
  flow_type TEXT DEFAULT 'vendor',
  
  -- Recommendation fields
  recommendation_count INTEGER DEFAULT 0,
  recommended_vendors TEXT,
  
  -- Payment fields
  amount_paid TEXT,
  payment_id TEXT,
  
  -- Social profiles
  linkedin TEXT,
  calendly TEXT,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Profile status table for bot workflow
CREATE TABLE IF NOT EXISTS profile_status (
  id SERIAL PRIMARY KEY,
  number TEXT,
  field_name TEXT,
  is_completed BOOLEAN DEFAULT FALSE,
  UNIQUE(number, field_name),
  FOREIGN KEY (number) REFERENCES users(number)
);

-- OTP Verifications table
CREATE TABLE IF NOT EXISTS otp_verifications (
  id SERIAL PRIMARY KEY,
  phone_number VARCHAR(20) NOT NULL,
  otp_code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  verified BOOLEAN DEFAULT FALSE
);

-- Create index on phone_number for faster lookups
CREATE INDEX IF NOT EXISTS idx_otp_phone_number ON otp_verifications(phone_number);

-- User Goals table
CREATE TABLE IF NOT EXISTS user_goals (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  goal_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Business Details table
CREATE TABLE IF NOT EXISTS business_details (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  business_name VARCHAR(255),
  business_type VARCHAR(100),
  industry VARCHAR(100),
  linkedin_url VARCHAR(255),
  website VARCHAR(255),
  logo_url VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  vendor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  client_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Requirements table
CREATE TABLE IF NOT EXISTS requirements (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  budget DECIMAL(10, 2),
  deadline TIMESTAMP WITH TIME ZONE,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Referrals table
CREATE TABLE IF NOT EXISTS referrals (
  id SERIAL PRIMARY KEY,
  referrer_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  referred_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  referral_code VARCHAR(50) UNIQUE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  commission_earned DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reference code generator function
CREATE OR REPLACE FUNCTION generate_referral_code() RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  result TEXT := '';
  i INTEGER := 0;
BEGIN
  FOR i IN 1..8 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::INTEGER, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically create a referral code for new users
CREATE OR REPLACE FUNCTION create_referral_code_for_user() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO referrals (referrer_id, referral_code, status)
  VALUES (NEW.id, generate_referral_code(), 'active');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER create_referral_code_trigger
AFTER INSERT ON users
FOR EACH ROW
EXECUTE FUNCTION create_referral_code_for_user(); 