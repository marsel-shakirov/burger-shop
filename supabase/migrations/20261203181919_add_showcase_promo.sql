ALTER TABLE public.promos
    DROP CONSTRAINT promos_kind_check,
    DROP CONSTRAINT promos_kind_fields_check,
    ADD CONSTRAINT promos_kind_check CHECK (kind IN ('coupon', 'bonus', 'showcase')),
    ADD CONSTRAINT promos_kind_fields_check CHECK (
        CASE kind
            WHEN 'coupon' THEN value IS NOT NULL AND value_caption IS NOT NULL AND code IS NOT NULL
            WHEN 'bonus' THEN value IS NOT NULL AND value_caption IS NOT NULL
                AND cta_label IS NOT NULL AND bonus_amount IS NOT NULL
            WHEN 'showcase' THEN cta_label IS NOT NULL AND btrim(cta_label) <> ''
                AND num_nonnulls(product_id, category_id, menu_id) = 1
            ELSE false
        END
    );

WITH showcase AS (
    INSERT INTO public.promos (kind, title, description, terms, theme, image_path, cta_label, product_id, sort_order)
    SELECT 'showcase', 'Тройной. С тремя сырами',
        'Три говяжьи котлеты, чеддер, эмменталь и пикантный твёрдый сыр.',
        '', 'mustard', image_path, 'Открыть бургер', id, -1
    FROM public.products
    WHERE id = 1 AND name = 'Тройной Чизбургер Три Сыра'
    RETURNING id
)
INSERT INTO public.promo_translations (promo_id, locale, title, description, terms, cta_label)
SELECT id, 'en', 'Triple Patty. Three Cheeses.',
    'Three beef patties with cheddar, Emmental, and a tangy hard cheese.',
    '', 'View burger'
FROM showcase;
