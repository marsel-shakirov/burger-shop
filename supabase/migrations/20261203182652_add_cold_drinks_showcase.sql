ALTER TABLE public.promos
    DROP CONSTRAINT promos_theme_check,
    ADD CONSTRAINT promos_theme_check CHECK (theme IN ('mustard', 'pickle', 'ketchup', 'ice'));

CREATE TABLE public.promo_display_products (
    promo_id integer NOT NULL REFERENCES public.promos(id) ON DELETE CASCADE,
    product_id integer NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    position smallint NOT NULL CHECK (position BETWEEN 1 AND 3),
    PRIMARY KEY (promo_id, product_id),
    UNIQUE (promo_id, position)
);

ALTER TABLE public.promo_display_products ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.promo_display_products FROM anon, authenticated;

WITH showcase AS (
    INSERT INTO public.promos (kind, title, description, terms, theme, cta_label, category_id, sort_order)
    SELECT 'showcase', 'Со льдом, пожалуйста',
        'Кокосовая матча, цитрусовый Бамбл кофе и гранатовый эспрессо-тоник.',
        '', 'ice', 'Холодные напитки', categories.id, -1
    FROM public.categories
    JOIN public.menus ON menus.id = categories.menu_id
    WHERE menus.slug = 'drinks' AND categories.slug = 'cold'
    RETURNING id, category_id
),
display_products AS (
    INSERT INTO public.promo_display_products (promo_id, product_id, position)
    SELECT showcase.id, products.id, lineup.position
    FROM showcase
    JOIN public.products ON products.category_id = showcase.category_id
    JOIN (VALUES (19, 1), (15, 2), (18, 3)) AS lineup(product_id, position)
        ON lineup.product_id = products.id
)
INSERT INTO public.promo_translations (promo_id, locale, title, description, terms, cta_label)
SELECT id, 'en', 'Over Ice, Please.',
    'Coconut matcha, citrusy Bumble Coffee, and pomegranate espresso tonic.',
    '', 'Explore cold drinks'
FROM showcase;
