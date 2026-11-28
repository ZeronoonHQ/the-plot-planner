-- Tactical Database Schema for "THE PLOT"
-- Target: Supabase (PostgreSQL)

-- 1. PROFILES Table (Extends Auth.Users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  username TEXT UNIQUE,
  avatar_url TEXT,
  clearance_level INTEGER DEFAULT 1,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. GRAND_SCHEMES Table
CREATE TABLE public.schemes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  title TEXT NOT NULL,
  primary_objective TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PLOTS Table
CREATE TABLE public.plots (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  scheme_id UUID REFERENCES public.schemes ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  objective TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. STEPS Table (Tasks)
CREATE TABLE public.steps (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  plot_id UUID REFERENCES public.plots ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  status TEXT CHECK (status IN ('todo', 'in-progress', 'done')) DEFAULT 'todo',
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. FEEDBACK Table
CREATE TABLE public.feedback (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  plot_id UUID REFERENCES public.plots ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL,
  content TEXT NOT NULL,
  timestamp_label TEXT NOT NULL, -- e.g. "JUST NOW"
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. CHAT_MESSAGES Table
CREATE TABLE public.chat_messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  scheme_id UUID REFERENCES public.schemes ON DELETE CASCADE NOT NULL,
  plot_id UUID REFERENCES public.plots ON DELETE CASCADE, -- NULL if global chat
  role TEXT CHECK (role IN ('user', 'model')) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. SYSTEM_CONFIG Table (Personality and Memory)
CREATE TABLE public.system_config (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  scheme_id UUID REFERENCES public.schemes ON DELETE CASCADE UNIQUE NOT NULL,
  personality TEXT DEFAULT 'Analytical, tactical AI core. Focused on mission success.',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. SCHEME_MEMORY Table (List of facts/data)
CREATE TABLE public.scheme_memory (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  scheme_id UUID REFERENCES public.schemes ON DELETE CASCADE NOT NULL,
  fact TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS (Row Level Security) Configuration
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_memory ENABLE ROW LEVEL SECURITY;

-- Creation Policy: Users can only see their own data
CREATE POLICY "Users can manage their own schemes" ON schemes FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage plots via scheme" ON plots FOR ALL USING (
  EXISTS (SELECT 1 FROM schemes WHERE schemes.id = plots.scheme_id AND schemes.user_id = auth.uid())
);
CREATE POLICY "Users can manage steps via plot" ON steps FOR ALL USING (
  EXISTS (
    SELECT 1 FROM plots 
    JOIN schemes ON plots.scheme_id = schemes.id 
    WHERE plots.id = steps.plot_id AND schemes.user_id = auth.uid()
  )
);
CREATE POLICY "Users can manage feedback via plot" ON feedback FOR ALL USING (
  EXISTS (
    SELECT 1 FROM plots 
    JOIN schemes ON plots.scheme_id = schemes.id 
    WHERE plots.id = feedback.plot_id AND schemes.user_id = auth.uid()
  )
);
CREATE POLICY "Users can manage chat messages via scheme" ON chat_messages FOR ALL USING (
  EXISTS (SELECT 1 FROM schemes WHERE schemes.id = chat_messages.scheme_id AND schemes.user_id = auth.uid())
);
CREATE POLICY "Users can manage system config via scheme" ON system_config FOR ALL USING (
  EXISTS (SELECT 1 FROM schemes WHERE schemes.id = system_config.scheme_id AND schemes.user_id = auth.uid())
);
CREATE POLICY "Users can manage scheme memory via scheme" ON scheme_memory FOR ALL USING (
  EXISTS (SELECT 1 FROM schemes WHERE schemes.id = scheme_memory.scheme_id AND schemes.user_id = auth.uid())
);

-- Realtime Configuration
ALTER PUBLICATION supabase_realtime ADD TABLE plots;
ALTER PUBLICATION supabase_realtime ADD TABLE steps;
ALTER PUBLICATION supabase_realtime ADD TABLE feedback;
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE system_config;
ALTER PUBLICATION supabase_realtime ADD TABLE scheme_memory;
