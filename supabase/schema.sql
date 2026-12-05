-- AP CONSTABLE 2027 - PostgreSQL / Supabase Schema
-- Compatible with Supabase Auth + PostgreSQL 15+

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  phone TEXT,
  district TEXT DEFAULT 'Visakhapatnam',
  preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'te')),
  target_category TEXT NOT NULL DEFAULT 'OC' CHECK (target_category IN ('OC', 'EWS', 'BC', 'SC', 'ST', 'Ex-Servicemen')),
  streak_days INTEGER NOT NULL DEFAULT 1,
  last_active_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exam_config (
  id INTEGER PRIMARY KEY DEFAULT 1,
  exam_name TEXT NOT NULL DEFAULT 'AP Police Constable Preliminary Written Examination',
  total_questions INTEGER NOT NULL DEFAULT 200,
  total_marks INTEGER NOT NULL DEFAULT 200,
  duration_minutes INTEGER NOT NULL DEFAULT 180,
  negative_marking NUMERIC(4,2) NOT NULL DEFAULT 0.00,
  ranking_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  exam_target_date DATE NOT NULL DEFAULT '2027-01-31',
  notification_status_note TEXT NOT NULL,
  subject_distribution JSONB NOT NULL DEFAULT '{}'::jsonb,
  qualifying_cutoffs JSONB NOT NULL DEFAULT '{"OC": 40, "EWS": 40, "BC": 35, "SC": 30, "ST": 30}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS subjects (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  name_te TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  topics JSONB NOT NULL DEFAULT '[]'::jsonb,
  description TEXT
);

CREATE TABLE IF NOT EXISTS questions (
  id SERIAL PRIMARY KEY,
  subject TEXT NOT NULL,
  topic TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  question_text TEXT NOT NULL,
  question_text_te TEXT,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  option_a_te TEXT,
  option_b_te TEXT,
  option_c_te TEXT,
  option_d_te TEXT,
  correct_answer TEXT NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
  explanation TEXT NOT NULL,
  explanation_te TEXT,
  wrong_options_explanation TEXT,
  math_trick TEXT,
  gk_fact TEXT,
  related_topic TEXT,
  question_source TEXT NOT NULL DEFAULT 'Syllabus-Aligned Model Question',
  is_verified_pyq BOOLEAN NOT NULL DEFAULT FALSE,
  paper_year INTEGER,
  language TEXT NOT NULL DEFAULT 'Bilingual',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tests (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  title_te TEXT,
  category TEXT NOT NULL CHECK (category IN ('full_mock', 'subject_wise', 'practice', 'previous_paper', 'daily_100')),
  sub_category TEXT,
  subject TEXT,
  difficulty TEXT NOT NULL DEFAULT 'Medium' CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  description TEXT,
  total_questions INTEGER NOT NULL,
  total_marks NUMERIC(6,2) NOT NULL,
  duration_minutes INTEGER NOT NULL,
  negative_marking NUMERIC(4,2) NOT NULL DEFAULT 0.00,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  scheduled_at TIMESTAMPTZ,
  paper_year INTEGER,
  source_label TEXT NOT NULL DEFAULT 'Syllabus-Aligned Model Test',
  question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS attempts (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  test_id INTEGER NOT NULL REFERENCES tests(id) ON DELETE CASCADE,
  mode TEXT NOT NULL DEFAULT 'exam' CHECK (mode IN ('exam', 'practice')),
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted')),
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  submitted_at TIMESTAMPTZ,
  time_taken_seconds INTEGER DEFAULT 0,
  responses JSONB NOT NULL DEFAULT '{}'::jsonb,
  question_order JSONB NOT NULL DEFAULT '[]'::jsonb,
  total_marks_scored NUMERIC(6,2) DEFAULT 0,
  max_marks NUMERIC(6,2) DEFAULT 0,
  correct_count INTEGER DEFAULT 0,
  incorrect_count INTEGER DEFAULT 0,
  unattempted_count INTEGER DEFAULT 0,
  accuracy_percent NUMERIC(5,2) DEFAULT 0,
  subject_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS bookmarks (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  personal_note TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, question_id)
);

CREATE TABLE IF NOT EXISTS revision_lists (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS current_affairs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  title_te TEXT,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  summary_te TEXT,
  key_points JSONB NOT NULL DEFAULT '[]'::jsonb,
  published_date DATE NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT,
  is_monthly_digest BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  link TEXT DEFAULT '/tests',
  is_global BOOLEAN NOT NULL DEFAULT TRUE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
