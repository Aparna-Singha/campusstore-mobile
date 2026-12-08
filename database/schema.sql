-- Assignment 6: run once in a fresh, student-owned Supabase development project.
-- Inspect public.category and public.products first. Existing tables cause this
-- transaction to fail without dropping or changing their records.
BEGIN;

CREATE TABLE public.category (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE CHECK (btrim(name) <> ''),
  image text NOT NULL CHECK (image ~ '^https://[^ ]+$'),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.products (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL CHECK (btrim(name) <> ''),
  image text NOT NULL CHECK (image ~ '^https://[^ ]+$'),
  quantity text NOT NULL CHECK (btrim(quantity) <> ''),
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  category_id bigint NOT NULL REFERENCES public.category(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  is_available boolean NOT NULL DEFAULT true,
  CONSTRAINT products_category_name_unique UNIQUE (category_id, name)
);

ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Supabase may grant new public tables to API roles by default. A6 has no
-- client-read policy yet; A8 will grant SELECT explicitly after security review.
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
  FROM PUBLIC, anon, authenticated;

COMMIT;
