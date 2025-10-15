-- Create admin_users table for admin panel access
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'editor')),
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);

-- Enable Row Level Security
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Policy: Only authenticated users can view admin users
CREATE POLICY "Authenticated users can view admin users"
  ON admin_users
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Policy: Only admins can manage admin users
CREATE POLICY "Admins can manage admin users"
  ON admin_users
  FOR ALL
  USING (
    auth.uid() IN (
      SELECT id FROM admin_users WHERE role = 'admin' AND is_active = true
    )
  );
