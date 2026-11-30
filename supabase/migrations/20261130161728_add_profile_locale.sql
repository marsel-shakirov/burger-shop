ALTER TABLE public.profiles
    ADD COLUMN locale text CHECK (locale IN ('ru', 'en'));
