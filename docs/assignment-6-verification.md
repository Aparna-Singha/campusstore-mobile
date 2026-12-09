# Assignment 6 verification — relational schema

Official specification: [Week 3 Assignment 6](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md#assignment-6--build-the-campusstore-database).

## Setup and status

`database/schema.sql` is a **first-time, fresh-project script**. Inspect the student's development project in Table Editor and SQL Editor before running it. It uses a transaction, creates only `public.category` and `public.products`, and never drops tables or deletes rows. It is intentionally not rerunnable after successful creation. If the tables already exist, inspect and reconcile them instead of rerunning the script.

One category can contain many products; each product has one required `category_id` referencing `category.id`. Generated `bigint` primary keys identify rows. A restricted foreign key prevents deletion of a category used by products. `numeric(10,2)` stores nonnegative rupee prices; `quantity` describes pack size. `is_available` defaults to true for the later public-read policy. Both tables have RLS enabled and no client write policies. A6 leaves client reads closed; A8 adds reviewed SELECT grants and policies.

## Database checks to execute in the authorized development project

1. Inspect Table Editor, SQL Editor, Data API settings, roles and RLS. Confirm this is the student's development project and that the two table names are available.
2. Run `database/schema.sql` once. Confirm its transaction succeeds.
3. Run the read-only introspection below. The first query must return exactly two rows with `rowsecurity = true`; the second must show the `products.category_id` foreign key, the nonnegative price check, and the unique category name.

```sql
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename;

SELECT conrelid::regclass AS table_name, conname, pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conrelid IN ('public.category'::regclass, 'public.products'::regclass)
ORDER BY table_name, conname;
```

For each negative test, use a separate `BEGIN; ... ROLLBACK;` in SQL Editor and record the **actual database error**. Test duplicate category names, null required fields, negative price, unknown category ID, and deletion of a referenced category after A7 seed. Use an existing category ID returned by a query; never assume IDs start at 1. Roll back valid test inserts too. An expected constraint error aborts its transaction, so issue `ROLLBACK` before the next test. Do not leave test rows behind.

## Evidence

| Check | Status |
|---|---|
| SQL source and relationship reviewed locally | PASS |
| `npx tsc --noEmit`, `npm run lint`, `git diff --check` | PASS — executed locally with the project's existing dependency copy |
| `npx expo-doctor` | FAIL — 17/20; Metro/config reads timed out and Expo API/React Native Directory requests failed, so this run does not establish a package incompatibility |
| `npm audit` | PASS with findings — 3 moderate, 0 high, 0 critical |
| Tables, generated IDs, constraints and RLS in student Supabase project | STUDENT-REPORTED PASS — raw SQL output not reviewed by Codex |
| Rollback testing | STUDENT-REPORTED PASS — errors and rollback results not reviewed by Codex |
| Public API read of both tables | PASS — Codex observed HTTP 200, 5 categories and 15 products on 9 December 2026 |
| Two genuine screenshots and a 30–60-second demo | PENDING — no A6 media in repository |

## Student-reported completion (9 December 2026)

The student reports that the A6 tables, constraints and RLS were created and checked, including rollback testing. Codex did not observe the SQL Editor output, the constraint errors, or the RLS settings, so these are **student-reported results**, not independently executed database tests. The configured public API returned five category rows and 15 product rows in a separate read-only check; this confirms those tables are currently readable through the API but does not establish the constraint or rollback results.

Raw SQL results and milestone media are still pending review. Capture real Table Editor/schema and RLS screenshots under `screenshots/assignment-6/`, and a real walkthrough under `demo/assignment-6/`. Do not include keys or passwords. A submission tag still waits for the required evidence.
