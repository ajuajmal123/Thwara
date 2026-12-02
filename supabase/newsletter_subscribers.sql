-- ==============================================================================
-- NEWSLETTER SUBSCRIBERS
-- Run once in the Supabase SQL Editor (also included in schema.sql for fresh setups).
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email TEXT NOT NULL,
    phone TEXT,                         -- E.164, e.g. +919876543210
    agreed_to_privacy BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- One row per email, case-insensitive
CREATE UNIQUE INDEX IF NOT EXISTS idx_newsletter_subscribers_email
    ON public.newsletter_subscribers (lower(email));
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_created_at
    ON public.newsletter_subscribers (created_at DESC);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Anyone may subscribe; nobody but the service role can read the list
DROP POLICY IF EXISTS "Public insert on newsletter_subscribers" ON public.newsletter_subscribers;
CREATE POLICY "Public insert on newsletter_subscribers"
    ON public.newsletter_subscribers FOR INSERT WITH CHECK (true);
