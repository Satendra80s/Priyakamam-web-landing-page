-- ============================================================
-- AWS Data Engineering Masterclass — Supabase Database Schema
-- ============================================================
-- Run this SQL in your Supabase SQL Editor to set up all tables
-- and Row Level Security (RLS) policies for the landing page
-- and Admin Dashboard.
--
-- After running this schema, create an admin user in:
-- Supabase Dashboard -> Authentication -> Users -> Add user
-- ============================================================

-- 1. Site Settings (singleton row id = 1 storing brand, hero, instructor, pricing, CTA, footer, media)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Learning Outcomes ("What You Will Learn")
CREATE TABLE IF NOT EXISTS public.learning_topics (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'Database',
  tag TEXT NOT NULL DEFAULT 'Core Skill',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Curriculum Modules
CREATE TABLE IF NOT EXISTS public.curriculum_modules (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  module_number TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  duration TEXT NOT NULL,
  topics JSONB NOT NULL DEFAULT '[]'::jsonb,
  video_preview_url TEXT,
  video_preview_title TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Real-World Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  thumbnail TEXT NOT NULL,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  skills_gained JSONB NOT NULL DEFAULT '[]'::jsonb,
  architecture_highlights TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Student Testimonials
CREATE TABLE IF NOT EXISTS public.testimonials (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  previous_role TEXT,
  company TEXT,
  photo TEXT,
  review TEXT NOT NULL,
  career_story TEXT,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  video_url TEXT,
  cohort TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. FAQs
CREATE TABLE IF NOT EXISTS public.faqs (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Enrollments / Registrations (Clients)
CREATE TABLE IF NOT EXISTS public.enrollments (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  program_tier TEXT DEFAULT 'Free 90-Min Live Masterclass',
  current_role_title TEXT,
  experience_level TEXT NOT NULL,
  goals TEXT,
  notes TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'enrolled', 'cancelled')),
  payment_status TEXT NOT NULL DEFAULT 'awaiting_gateway' CHECK (payment_status IN ('awaiting_gateway', 'pending', 'paid', 'refunded')),
  amount_quoted NUMERIC(10, 2),
  currency TEXT DEFAULT 'USD',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.curriculum_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- Public read policies for landing page content
CREATE POLICY "Public can read site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public can read learning_topics" ON public.learning_topics FOR SELECT USING (true);
CREATE POLICY "Public can read curriculum_modules" ON public.curriculum_modules FOR SELECT USING (true);
CREATE POLICY "Public can read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public can read testimonials" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Public can read faqs" ON public.faqs FOR SELECT USING (true);

-- Anyone can submit an enrollment registration
CREATE POLICY "Public can insert enrollments" ON public.enrollments FOR INSERT WITH CHECK (true);

-- Authenticated admin policies (full CRUD for signed-in users)
-- For stricter production multi-user apps, replace `auth.role() = 'authenticated'`
-- with a check against an explicit admin email or custom role claim.
CREATE POLICY "Admins manage site_settings" ON public.site_settings
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins manage learning_topics" ON public.learning_topics
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins manage curriculum_modules" ON public.curriculum_modules
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins manage projects" ON public.projects
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins manage testimonials" ON public.testimonials
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins manage faqs" ON public.faqs
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins read & manage enrollments" ON public.enrollments
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Optional: Supabase Storage bucket for uploaded images/videos
-- Run separately if you want direct media uploads from the admin panel:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('masterclass-media', 'masterclass-media', true)
-- ON CONFLICT (id) DO NOTHING;
