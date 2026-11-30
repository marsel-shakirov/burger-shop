ALTER TABLE public.order_items
    ADD COLUMN product_name_en text CHECK (btrim(product_name_en) <> '');
