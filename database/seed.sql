-- Assignment 7: safe to rerun against the A6 schema. Existing rows are not
-- overwritten. The unique category name and (category_id, product name)
-- constraints prevent duplicate seed records.
-- For the Table Editor exercise, run the first transaction, manually insert
-- "Campus Sticky Notes" into Stationery & Notes, then run the second.

BEGIN;
INSERT INTO public.category (name, image) VALUES
  ('Stationery & Notes', 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=480&q=75'),
  ('Campus Snacks', 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=480&q=75'),
  ('Study Gear', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=480&q=75'),
  ('Bottles & Hydration', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=480&q=75'),
  ('Hostel Essentials', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=480&q=75')
ON CONFLICT (name) DO NOTHING;
COMMIT;

BEGIN;
INSERT INTO public.products (category_id, name, quantity, price, image)
SELECT c.id, v.name, v.quantity, v.price, v.image
FROM (VALUES
  ('Stationery & Notes', 'A5 Spiral Notebook', '160 pages', 89.00, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=480&q=75'),
  ('Stationery & Notes', 'Black Gel Pen', '1 pen', 35.00, 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=480&q=75'),
  ('Stationery & Notes', 'Campus Sticky Notes', '100 sheets', 59.00, 'https://placehold.co/480x480/png?text=Sticky+Notes'),
  ('Stationery & Notes', 'Pastel Highlighter Set', '4 markers', 149.00, 'https://placehold.co/480x480/png?text=Highlighters'),
  ('Campus Snacks', 'Chocolate Bites', '100 g pack', 65.00, 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=480&q=75'),
  ('Campus Snacks', 'Snack Selection', 'Assorted pack', 120.00, 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=480&q=75'),
  ('Campus Snacks', 'Roasted Peanut Pack', '150 g pack', 55.00, 'https://placehold.co/480x480/png?text=Peanuts'),
  ('Campus Snacks', 'Oats Granola Bar', '2 bars', 79.00, 'https://placehold.co/480x480/png?text=Granola+Bar'),
  ('Study Gear', 'Desk Study Lamp', '1 lamp', 699.00, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=480&q=75'),
  ('Study Gear', 'Study Workspace Kit', '1 kit', 299.00, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=480&q=75'),
  ('Study Gear', 'Revision Index Cards', '100 cards', 99.00, 'https://placehold.co/480x480/png?text=Index+Cards'),
  ('Study Gear', 'Compact Desk Organizer', '1 organizer', 249.00, 'https://placehold.co/480x480/png?text=Desk+Organizer'),
  ('Bottles & Hydration', 'Steel Water Bottle', '750 ml', 399.00, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=480&q=75'),
  ('Bottles & Hydration', 'Campus Travel Cup', '350 ml', 249.00, 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=480&q=75'),
  ('Bottles & Hydration', 'Insulated Water Flask', '500 ml', 449.00, 'https://placehold.co/480x480/png?text=Water+Flask')
) AS v(category_name, name, quantity, price, image)
JOIN public.category AS c ON c.name = v.category_name
WHERE true
ON CONFLICT (category_id, name) DO NOTHING;
COMMIT;
