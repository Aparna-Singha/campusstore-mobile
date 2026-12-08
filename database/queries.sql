-- Assignment 7 exercises. Run after schema.sql and seed.sql on the student's
-- development project. These queries have not been run against a live project.

-- 1. All categories.
SELECT id, name, image, created_at FROM public.category ORDER BY name;

-- 2. All products.
SELECT id, category_id, name, quantity, price, image
FROM public.products ORDER BY id;

-- 3. Products in a selected category, resolved by name rather than assumed ID.
SELECT p.id, p.name, p.quantity, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
WHERE c.name = 'Stationery & Notes'
ORDER BY p.name;

-- 4. Case-insensitive partial product-name search.
SELECT id, name, price FROM public.products
WHERE name ILIKE '%notebook%' ORDER BY name;

-- 5. Products below ₹100.
SELECT id, name, price FROM public.products
WHERE price < 100 ORDER BY price, name;

-- 6. All products sorted by ascending price.
SELECT id, name, price FROM public.products ORDER BY price, name;

-- 7. Product/category JOIN.
SELECT p.id, p.name AS product_name, c.name AS category_name, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- 8. Counts including the intentionally empty Hostel Essentials category.
SELECT c.id, c.name, COUNT(p.id) AS product_count
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.name;

-- 9. Targeted image update. Record the old image first. The A6 unique
-- constraint ensures this category/name pair identifies at most one row.
SELECT p.id, p.image FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
WHERE c.name = 'Stationery & Notes' AND p.name = 'A5 Spiral Notebook';

UPDATE public.products AS p
SET image = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=75'
FROM public.category AS c
WHERE p.category_id = c.id
  AND c.name = 'Stationery & Notes'
  AND p.name = 'A5 Spiral Notebook'
RETURNING p.id, p.name, p.image;

-- 10. Verify the intended row and compare its ID to the pre-update SELECT.
SELECT p.id, c.name AS category_name, p.name, p.image
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
WHERE c.name = 'Stationery & Notes' AND p.name = 'A5 Spiral Notebook';

-- Read-only catalogue invariants after a fresh seed. Expected: 5 categories,
-- 15 products, one odd-count category (3), and one empty category (0).
SELECT COUNT(*) AS category_count FROM public.category;
SELECT COUNT(*) AS product_count FROM public.products;
SELECT COUNT(*) AS distinct_products
FROM (SELECT category_id, name FROM public.products GROUP BY category_id, name) AS names;
SELECT COUNT(*) AS orphan_count FROM public.products AS p
LEFT JOIN public.category AS c ON c.id = p.category_id WHERE c.id IS NULL;
