CREATE TABLE public.menu_translations (
    menu_id integer NOT NULL REFERENCES public.menus(id) ON DELETE CASCADE,
    locale text NOT NULL CHECK (locale = 'en'),
    name text NOT NULL CHECK (btrim(name) <> ''),
    PRIMARY KEY (menu_id, locale)
);

CREATE TABLE public.category_translations (
    category_id integer NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
    locale text NOT NULL CHECK (locale = 'en'),
    name text NOT NULL CHECK (btrim(name) <> ''),
    PRIMARY KEY (category_id, locale)
);

CREATE TABLE public.product_translations (
    product_id integer NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    locale text NOT NULL CHECK (locale = 'en'),
    name text NOT NULL CHECK (btrim(name) <> ''),
    description text NOT NULL,
    PRIMARY KEY (product_id, locale)
);

CREATE TABLE public.promo_translations (
    promo_id integer NOT NULL REFERENCES public.promos(id) ON DELETE CASCADE,
    locale text NOT NULL CHECK (locale = 'en'),
    title text NOT NULL CHECK (btrim(title) <> ''),
    description text NOT NULL,
    terms text NOT NULL,
    value text,
    value_caption text,
    cta_label text,
    PRIMARY KEY (promo_id, locale)
);

ALTER TABLE public.menu_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.category_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_translations ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE
    public.menu_translations,
    public.category_translations,
    public.product_translations,
    public.promo_translations
FROM anon, authenticated;
