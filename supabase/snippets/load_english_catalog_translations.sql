BEGIN;

CREATE TEMP TABLE catalog_translation_payload (
    entity text NOT NULL,
    entity_id integer NOT NULL,
    source_label text NOT NULL,
    source_fingerprint text NOT NULL,
    translation jsonb NOT NULL,
    PRIMARY KEY (entity, entity_id)
) ON COMMIT DROP;

INSERT INTO pg_temp.catalog_translation_payload (entity, entity_id, source_label, source_fingerprint, translation)
VALUES
    ('menus', 1, 'Бургеры', 'a4d35ead6462889f4440496b6bfb98ef', jsonb_build_object(
        'name', 'Burgers'
    )),
    ('menus', 2, 'Напитки', '0ae22c2723acb0a4fb3e364193cd8ee4', jsonb_build_object(
        'name', 'Drinks'
    )),
    ('categories', 1, 'Говядина', '39703297f96c67fffaf3afd2c361a5b6', jsonb_build_object(
        'name', 'Beef'
    )),
    ('categories', 2, 'Курица', '219e015d8ff83ef919d718584a634baf', jsonb_build_object(
        'name', 'Chicken'
    )),
    ('categories', 3, 'Рыба', 'c28c473ce5cc7a7fe3adb188099c9b0b', jsonb_build_object(
        'name', 'Fish'
    )),
    ('categories', 4, 'Холодные', '29d8466a0912f48b05c75ccbdfc900d3', jsonb_build_object(
        'name', 'Cold Drinks'
    )),
    ('categories', 5, 'Горячие', 'd227aa555d25e250d1e2f7ac82ef09bc', jsonb_build_object(
        'name', 'Hot Drinks'
    )),
    ('products', 1, 'Тройной Чизбургер Три Сыра', '95392c78a975f41bef2cbdd9bc3e0da6', jsonb_build_object(
        'name', 'Three-Cheese Triple Cheeseburger',
        'description', 'Three juicy patties made from whole cuts of beef, with cheddar, Emmental, and a tangy hard cheese. Topped with onion, two crunchy pickle slices, ketchup, and mustard on a classic caramelized bun.'
    )),
    ('products', 2, 'Биг Хит', '855c6a3d3341fc6800646cbe1d8d6703', jsonb_build_object(
        'name', 'Big Hit',
        'description', 'Two patties made with 100% ground beef, pickles, fresh iceberg lettuce, a slice of processed cheddar, and signature Big Hit sauce on a new bun topped with two kinds of sesame seeds.'
    )),
    ('products', 3, 'Гранд Де Люкс', '58d6bd401c1ac7f7493db1cd6f105b58', jsonb_build_object(
        'name', 'Grand Deluxe',
        'description', 'A juicy grilled beef patty on a caramelized sesame bun with two slices of cheddar, fresh lettuce, a tomato slice, onion, pickles, ketchup, mustard, and our signature sauce.'
    )),
    ('products', 4, 'Двойной Чизбургер', '2f09454816d536a96f897452c70f1f2e', jsonb_build_object(
        'name', 'Double Cheeseburger',
        'description', 'Two patties made from whole cuts of beef, two slices of cheddar, mustard, ketchup, onion, and two pickle slices on a caramelized bun.'
    )),
    ('products', 5, 'Биг Спешиал', 'af705578c6dcb92a01b71d2ac80d5f67', jsonb_build_object(
        'name', 'Big Special',
        'description', 'A large patty made with 100% selected ground beef on a large sesame bun, topped with three slices of Emmental, two tomato slices, fresh lettuce, onion, and smoky sauce.'
    )),
    ('products', 6, 'Чикенбургер', 'c8b519ff7b13ac13caa0b97f5c57c599', jsonb_build_object(
        'name', 'Chicken Burger',
        'description', 'A juicy chicken patty fried in breadcrumbs, served with fresh lettuce and our signature sauce on a caramelized bun.'
    )),
    ('products', 7, 'Биг Чикен Бургер', '3bc8e60bcfb92900a23d18a055b02f24', jsonb_build_object(
        'name', 'Big Chicken Burger',
        'description', 'A large sesame-bun burger with tender chicken breast in a crispy coating, Emmental cheese, juicy tomato slices, fresh lettuce, and our signature sauce.'
    )),
    ('products', 8, 'Чикен Премьер', '09fc36b7b8435a13206de1528d2727e1', jsonb_build_object(
        'name', 'Chicken Premier',
        'description', 'A juicy chicken patty in a crispy coating with cheddar, bacon, a slice of tomato, fresh lettuce, and our signature sauce on a sesame bun.'
    )),
    ('products', 9, 'Гамбургер', '88d16cf77e1a5d1b0e01dd0ac8784738', jsonb_build_object(
        'name', 'Hamburger',
        'description', 'A ground beef patty made from whole cuts of beef, with mustard, ketchup, onion, and a pickle slice on a caramelized bun.'
    )),
    ('products', 10, 'Чикен Хит', 'df9f91c4992dc693051691947d23d6a7', jsonb_build_object(
        'name', 'Chicken Hit',
        'description', 'A juicy chicken patty in a crispy coating with iceberg lettuce and our signature sauce on a caramelized sesame bun.'
    )),
    ('products', 11, 'Фиш Бургер', '3c589969f68a955a06bc433bf3d70fc8', jsonb_build_object(
        'name', 'Fish Burger',
        'description', 'A fried fillet of fish from the cod family, served on a steamed bun with half a slice of cheddar and our signature tartar sauce.'
    )),
    ('products', 12, 'Двойной Фиш Бургер', '4e8ed926aa867f54da21a4a62443be1f', jsonb_build_object(
        'name', 'Double Fish Burger',
        'description', 'Two fillets of fish from the cod family, served on a fluffy steamed bun with a slice of cheddar and tartar sauce.'
    )),
    ('products', 13, 'Двойной Биг Хит', '6a27c7ffd263137ca7585e78d52d9d36', jsonb_build_object(
        'name', 'Double Big Hit',
        'description', 'Four patties made with 100% ground beef, pickles, fresh iceberg lettuce, a slice of processed cheddar, and signature Big Hit sauce on a new bun topped with two kinds of sesame seeds.'
    )),
    ('products', 15, 'Бамбл кофе', '1611ae11e9186ef311255e2d2f5f587f', jsonb_build_object(
        'name', 'Bumble Coffee',
        'description', 'A bright blend of freshly reconstituted orange juice, espresso, and caramel syrup.'
    )),
    ('products', 18, 'Эспрессо-тоник Гранат', '103bdc257ebcd1e2137ae7502272874e', jsonb_build_object(
        'name', 'Pomegranate Espresso Tonic',
        'description', 'A refreshing coffee drink with pomegranate-flavored tonic and caramel syrup.'
    )),
    ('products', 19, 'Айс Матча Кокос', '30043efd4e37ea785a01d452a7a2779f', jsonb_build_object(
        'name', 'Iced Coconut Matcha',
        'description', 'A chilled milk-based drink made with matcha- and coconut-flavored tea concentrate.'
    )),
    ('products', 20, 'Айс Кофе Карамель Миндальный', 'd31caed6bbc27e69a702be0ecddc6398', jsonb_build_object(
        'name', 'Iced Almond Caramel Coffee',
        'description', 'A creamy, sweet almond milk cappuccino made with espresso, almond milk, and caramel syrup, served over ice.'
    )),
    ('products', 21, 'Бабл-ти Розовый помело', '467b22073716c03a77ee2138914a94e5', jsonb_build_object(
        'name', 'Pink Pomelo Bubble Tea',
        'description', 'Refreshing iced tea with pink pomelo-flavored syrup and grape-flavored pearls for an extra pop of texture.'
    )),
    ('products', 22, 'Бабл милк Жасмин-виноград', '972f4b71329f2f165512187a1b8a4e40', jsonb_build_object(
        'name', 'Jasmine Grape Bubble Milk',
        'description', 'Rich red grape, a hint of astringency from green tea extract, and delicate floral jasmine, balanced by creamy milk. Chewy grape-flavored pearls add texture.'
    )),
    ('products', 23, 'Фраппе Карамельный', '617b180f091b954eb4baad7d7345f20f', jsonb_build_object(
        'name', 'Caramel Frappé',
        'description', 'A light, refreshing drink with a delicate caramel flavor, topped with whipped cream and caramel sauce.'
    )),
    ('products', 24, 'Фраппе Клубничный', 'c35600afa3a30597a62c78692ff21c2e', jsonb_build_object(
        'name', 'Strawberry Frappé',
        'description', 'A smooth, creamy drink with a mild strawberry flavor and no large ice cubes. Topped with whipped cream and strawberry sauce.'
    )),
    ('products', 27, 'Чай зеленый Лайм-имбирь', '803244b0c9add7e110befa5f9d49cd8c', jsonb_build_object(
        'name', 'Lime & Ginger Green Tea',
        'description', 'Fragrant loose-leaf green tea with a bold lime and ginger flavor.'
    )),
    ('products', 29, 'Чай черный Тропические фрукты', 'a92164a3059fafcff05faa001c4981b2', jsonb_build_object(
        'name', 'Tropical Fruit Black Tea',
        'description', 'Fragrant loose-leaf black tea with rich tropical flavors of mango and pineapple, plus hibiscus and orange blossom.'
    )),
    ('products', 30, 'Чай Черный с чабрецом', '7b31079b12643b210eff463a05dab86c', jsonb_build_object(
        'name', 'Thyme Black Tea',
        'description', 'A fragrant, full-flavored black tea with thyme.'
    )),
    ('products', 32, 'Чай черный с горными травами', 'eb0ab6d2388c99793a509a1481e58ddb', jsonb_build_object(
        'name', 'Mountain Herb Black Tea',
        'description', 'Fragrant loose-leaf black tea with a rich thyme flavor.'
    )),
    ('promos', 1, 'Комбо с Двойным Биг Хитом', '47cb48e3e7d814f5a7e8a215777bb787', jsonb_build_object(
        'title', 'Double Big Hit Combo',
        'description', 'The biggest burger on the menu with any drink.',
        'terms', 'Until November 30',
        'value', '−30%',
        'value_caption', 'off the combo',
        'cta_label', NULL
    )),
    ('promos', 3, 'Второй бабл-ти за полцены', '2e8946e94df112940e2cb090fad4f229', jsonb_build_object(
        'title', 'Second Bubble Tea Half Price',
        'description', 'Pink pomelo, jasmine grape, and other chilled flavors.',
        'terms', 'Weekdays before 4:00 p.m.',
        'value', '−50%',
        'value_caption', 'off the second drink',
        'cta_label', NULL
    )),
    ('promos', 4, 'Бонусы за регистрацию', '4a4275bfe961097d4755a4cd0505e8f9', jsonb_build_object(
        'title', 'Sign-up Rewards',
        'description', 'Sign up and get 150 points added to your account.',
        'terms', '1 point = ₽1',
        'value', '+150',
        'value_caption', 'points added to your account',
        'cta_label', 'Sign up'
    ));

LOCK TABLE public.menus, public.categories, public.products, public.promos IN SHARE MODE;

DO $$
DECLARE
    changed_entries text;
BEGIN
    IF to_regclass('public.menu_translations') IS NULL
        OR to_regclass('public.category_translations') IS NULL
        OR to_regclass('public.product_translations') IS NULL
        OR to_regclass('public.promo_translations') IS NULL THEN
        RAISE EXCEPTION 'Apply create_catalog_translations before loading translations';
    END IF;

    WITH catalog AS (
        SELECT 'menus' AS entity, id AS entity_id, name AS source_label,
            md5(jsonb_build_array(slug, name)::text) AS source_fingerprint
        FROM public.menus
        UNION ALL
        SELECT 'categories' AS entity, id, name AS source_label,
            md5(jsonb_build_array(menu_id, slug, name)::text) AS source_fingerprint
        FROM public.categories
        UNION ALL
        SELECT 'products' AS entity, id, name AS source_label,
            md5(jsonb_build_array(category_id, name, description)::text) AS source_fingerprint
        FROM public.products
        UNION ALL
        SELECT 'promos' AS entity, id, title AS source_label,
            md5(jsonb_build_array(kind, title, description, terms, value, value_caption, cta_label)::text) AS source_fingerprint
        FROM public.promos
        WHERE kind IN ('coupon', 'bonus')
    )
    SELECT string_agg(
        format('%s/%s (%s)', entity, entity_id, coalesce(catalog.source_label, payload.source_label)),
        ', ' ORDER BY entity, entity_id
    )
    INTO changed_entries
    FROM catalog
    FULL JOIN pg_temp.catalog_translation_payload AS payload USING (entity, entity_id)
    WHERE catalog.source_fingerprint IS DISTINCT FROM payload.source_fingerprint;

    IF changed_entries IS NOT NULL THEN
        RAISE EXCEPTION 'Catalog entries changed since translation export: %', changed_entries;
    END IF;
END
$$;

INSERT INTO public.menu_translations AS target (menu_id, locale, name)
SELECT entity_id, 'en',
    translation ->> 'name'
FROM pg_temp.catalog_translation_payload
WHERE entity = 'menus'
ON CONFLICT (menu_id, locale) DO UPDATE SET
    name = EXCLUDED.name
WHERE target.name IS DISTINCT FROM EXCLUDED.name;

INSERT INTO public.category_translations AS target (category_id, locale, name)
SELECT entity_id, 'en',
    translation ->> 'name'
FROM pg_temp.catalog_translation_payload
WHERE entity = 'categories'
ON CONFLICT (category_id, locale) DO UPDATE SET
    name = EXCLUDED.name
WHERE target.name IS DISTINCT FROM EXCLUDED.name;

INSERT INTO public.product_translations AS target (product_id, locale, name, description)
SELECT entity_id, 'en',
    translation ->> 'name',
    translation ->> 'description'
FROM pg_temp.catalog_translation_payload
WHERE entity = 'products'
ON CONFLICT (product_id, locale) DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description
WHERE (target.name, target.description) IS DISTINCT FROM
    (EXCLUDED.name, EXCLUDED.description);

INSERT INTO public.promo_translations AS target (promo_id, locale, title, description, terms, value, value_caption, cta_label)
SELECT entity_id, 'en',
    translation ->> 'title',
    translation ->> 'description',
    translation ->> 'terms',
    translation ->> 'value',
    translation ->> 'value_caption',
    translation ->> 'cta_label'
FROM pg_temp.catalog_translation_payload
WHERE entity = 'promos'
ON CONFLICT (promo_id, locale) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    terms = EXCLUDED.terms,
    value = EXCLUDED.value,
    value_caption = EXCLUDED.value_caption,
    cta_label = EXCLUDED.cta_label
WHERE (target.title, target.description, target.terms, target.value, target.value_caption, target.cta_label) IS DISTINCT FROM
    (EXCLUDED.title, EXCLUDED.description, EXCLUDED.terms, EXCLUDED.value, EXCLUDED.value_caption, EXCLUDED.cta_label);

SELECT 'menus' AS entity, count(localized.menu_id) AS translated,
    count(*) - count(localized.menu_id) AS missing
FROM public.menus AS source
LEFT JOIN public.menu_translations AS localized
    ON localized.menu_id = source.id AND localized.locale = 'en'
UNION ALL
SELECT 'categories' AS entity, count(localized.category_id) AS translated,
    count(*) - count(localized.category_id) AS missing
FROM public.categories AS source
LEFT JOIN public.category_translations AS localized
    ON localized.category_id = source.id AND localized.locale = 'en'
UNION ALL
SELECT 'products' AS entity, count(localized.product_id) AS translated,
    count(*) - count(localized.product_id) AS missing
FROM public.products AS source
LEFT JOIN public.product_translations AS localized
    ON localized.product_id = source.id AND localized.locale = 'en'
UNION ALL
SELECT 'promos' AS entity, count(localized.promo_id) AS translated,
    count(*) - count(localized.promo_id) AS missing
FROM public.promos AS source
LEFT JOIN public.promo_translations AS localized
    ON localized.promo_id = source.id AND localized.locale = 'en'
ORDER BY entity;

COMMIT;
