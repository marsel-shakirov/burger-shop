ALTER TABLE public.promos
    DROP CONSTRAINT promos_theme_check,
    ADD CONSTRAINT promos_theme_check CHECK (theme IN ('mustard', 'pickle', 'ketchup', 'ice', 'frappe'));

WITH showcase AS (
    INSERT INTO public.promos (kind, title, description, terms, theme, cta_label, category_id, sort_order)
    SELECT 'showcase', 'Клубника или карамель?',
        'Два фраппе со взбитыми сливками. Выбирай свой вкус.',
        '', 'frappe', 'Выбрать фраппе', categories.id, -1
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
    JOIN (VALUES (24, 1), (23, 2)) AS lineup(product_id, position)
        ON lineup.product_id = products.id
)
INSERT INTO public.promo_translations (promo_id, locale, title, description, terms, cta_label)
SELECT id, 'en', 'Strawberry or Caramel?',
    'Two frappés topped with whipped cream. Which one’s yours?',
    '', 'Choose your frappé'
FROM showcase;
