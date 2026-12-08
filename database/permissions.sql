-- Assignment 8: apply only to the student's inspected development project
-- after A6 schema and A7 seed. Safe to rerun when only these two named policies
-- exist. Unexpected policies or effective client write privileges abort.
BEGIN;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('category', 'products')
      AND NOT (
        (tablename = 'category' AND policyname = 'campusstore_category_read')
        OR (tablename = 'products' AND policyname = 'campusstore_products_read')
      )
  ) THEN
    RAISE EXCEPTION 'Review existing catalogue policies before applying permissions.sql';
  END IF;

  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND ((tablename = 'category' AND policyname = 'campusstore_category_read')
        OR (tablename = 'products' AND policyname = 'campusstore_products_read'))
      AND (cmd <> 'SELECT' OR permissive <> 'PERMISSIVE')
  ) THEN
    RAISE EXCEPTION 'Named catalogue policy has an unexpected command or mode';
  END IF;
END $$;

ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
  FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'category'
      AND policyname = 'campusstore_category_read'
  ) THEN
    CREATE POLICY campusstore_category_read ON public.category
      FOR SELECT TO anon, authenticated USING (true);
  ELSE
    ALTER POLICY campusstore_category_read ON public.category
      TO anon, authenticated USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'products'
      AND policyname = 'campusstore_products_read'
  ) THEN
    CREATE POLICY campusstore_products_read ON public.products
      FOR SELECT TO anon, authenticated USING (is_available = true);
  ELSE
    ALTER POLICY campusstore_products_read ON public.products
      TO anon, authenticated USING (is_available = true);
  END IF;
END $$;

-- Effective privileges include inherited grants. If another role still grants
-- client writes, stop and review that grant rather than publishing the API.
DO $$
DECLARE
  candidate record;
  column_name text;
BEGIN
  FOR candidate IN
    SELECT role_name, table_name
    FROM (VALUES ('anon'), ('authenticated')) AS roles(role_name)
    CROSS JOIN (VALUES ('public.category'), ('public.products')) AS tables(table_name)
  LOOP
    IF has_table_privilege(candidate.role_name, candidate.table_name, 'INSERT')
      OR has_table_privilege(candidate.role_name, candidate.table_name, 'UPDATE')
      OR has_table_privilege(candidate.role_name, candidate.table_name, 'DELETE')
    THEN
      RAISE EXCEPTION 'Effective table write grant remains for % on %',
        candidate.role_name, candidate.table_name;
    END IF;

    FOR column_name IN
      SELECT attname FROM pg_attribute
      WHERE attrelid = candidate.table_name::regclass
        AND attnum > 0 AND NOT attisdropped
    LOOP
      IF has_column_privilege(candidate.role_name, candidate.table_name,
                              column_name, 'INSERT')
        OR has_column_privilege(candidate.role_name, candidate.table_name,
                                column_name, 'UPDATE')
      THEN
        RAISE EXCEPTION 'Effective column write grant remains for % on %.%',
          candidate.role_name, candidate.table_name, column_name;
      END IF;
    END LOOP;
  END LOOP;
END $$;

COMMIT;

-- Read-only verification output. Record actual rows in the A8 report.
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename;

SELECT tablename, policyname, roles, cmd, qual FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename, policyname;

SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_select,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS roles(role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS tables(table_name)
ORDER BY role_name, table_name;
