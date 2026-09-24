-- ==========================================================
-- VOCA APP - SUPABASE DATABASE SCHEMA
-- Matches Product Specification Section 16 & 17
-- ==========================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. SECTIONS TABLE
CREATE TABLE IF NOT EXISTS public.sections (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    description TEXT NOT NULL,
    description_ar TEXT NOT NULL,
    order_index INTEGER NOT NULL,
    prerequisite_section_id TEXT REFERENCES public.sections(id),
    passing_score INTEGER DEFAULT 80,
    difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
    status TEXT DEFAULT 'available',
    icon TEXT NOT NULL,
    color TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. WORDS TABLE
CREATE TABLE IF NOT EXISTS public.words (
    id TEXT PRIMARY KEY,
    section_id TEXT NOT NULL REFERENCES public.sections(id) ON DELETE CASCADE,
    word TEXT NOT NULL,
    meaning TEXT NOT NULL,
    pronunciation TEXT NOT NULL,
    example TEXT NOT NULL,
    example_ar TEXT NOT NULL,
    part_of_speech TEXT NOT NULL,
    difficulty TEXT DEFAULT 'beginner',
    audio_url TEXT,
    image_url TEXT,
    related_words JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. QUESTIONS TABLE
CREATE TABLE IF NOT EXISTS public.questions (
    id TEXT PRIMARY KEY,
    section_id TEXT NOT NULL REFERENCES public.sections(id) ON DELETE CASCADE,
    type TEXT NOT NULL, -- multiple_choice, listening, matching, fill_in_blank, situation
    question TEXT NOT NULL,
    question_ar TEXT,
    options JSONB DEFAULT '[]'::jsonb,
    correct_answer TEXT NOT NULL,
    matching_pairs JSONB,
    blank_sentence TEXT,
    audio_prompt TEXT,
    explanation TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. USER PROFILES
CREATE TABLE IF NOT EXISTS public.user_profiles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT,
    xp INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    streak INTEGER DEFAULT 1,
    last_active_date DATE DEFAULT CURRENT_DATE,
    tests_passed INTEGER DEFAULT 0,
    words_learned INTEGER DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. USER PROGRESS TABLE
CREATE TABLE IF NOT EXISTS public.user_progress (
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    section_id TEXT NOT NULL REFERENCES public.sections(id) ON DELETE CASCADE,
    words_completed INTEGER DEFAULT 0,
    practice_completed INTEGER DEFAULT 0,
    test_passed INTEGER DEFAULT 0,
    best_score INTEGER DEFAULT 0,
    last_attempt_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, section_id)
);

-- 6. TEST ATTEMPTS TABLE
CREATE TABLE IF NOT EXISTS public.test_attempts (
    id TEXT PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    section_id TEXT NOT NULL REFERENCES public.sections(id) ON DELETE CASCADE,
    score INTEGER NOT NULL,
    passed INTEGER NOT NULL,
    attempt_number INTEGER DEFAULT 1,
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    details JSONB
);

-- 7. WORD PROGRESS TABLE
CREATE TABLE IF NOT EXISTS public.word_progress (
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    word_id TEXT NOT NULL REFERENCES public.words(id) ON DELETE CASCADE,
    status TEXT NOT NULL CHECK (status IN ('new', 'learning', 'review_later', 'known')),
    review_count INTEGER DEFAULT 0,
    last_reviewed_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, word_id)
);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.words ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.word_progress ENABLE ROW LEVEL SECURITY;

-- Read policies for curriculum
CREATE POLICY "Public read sections" ON public.sections FOR SELECT USING (true);
CREATE POLICY "Public read words" ON public.words FOR SELECT USING (true);
CREATE POLICY "Public read questions" ON public.questions FOR SELECT USING (true);

-- User-specific policies
CREATE POLICY "Users can manage own profile" ON public.user_profiles
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own progress" ON public.user_progress
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own attempts" ON public.test_attempts
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own word progress" ON public.word_progress
    FOR ALL USING (auth.uid() = user_id);
