# Week 3 viva — CampusStore Assignments 6–10

These answers use the proposed CampusStore schema and current application source. Live backend outcomes remain pending until tested.

1. **Why a database instead of bundled arrays?** An administrator can change centrally stored catalogue rows without shipping a new app bundle. The app reads the latest rows when screens mount.
2. **Supabase versus PostgreSQL?** PostgreSQL stores and enforces the relational data. Supabase hosts it and provides the dashboard, Data API and client SDK used by CampusStore.
3. **How do keys protect relationships?** `category.id` and `products.id` are primary keys. `products.category_id` must reference an existing category, so an orphan product cannot be inserted. Deleting a referenced category is restricted.
4. **Why numeric price and text quantity?** `numeric(10,2)` supports exact decimal prices and a nonnegative check. `quantity` describes a pack, such as `750 ml` or `160 pages`, which is not a number suitable for arithmetic.
5. **GRANT versus RLS?** GRANT permits an operation on a table; RLS determines which rows that operation can access. Both are needed for a read-only public catalogue.
6. **Why can a publishable key be bundled?** It identifies the Supabase project and uses client roles; it does not bypass table grants or RLS. Those database controls protect the rows.
7. **Why test with a guest key instead of a secret key?** A secret key has privileged access and can bypass client restrictions. Guest tests prove the behavior the mobile app actually receives.
8. **Why does SQL Editor SELECT not prove public API access?** SQL Editor commonly runs as an elevated database role. The guest Data API may still lack exposure, SELECT grants or an RLS policy.
9. **What does the effect dependency array control?** Home's empty array starts its category query on mount. Category detail depends on `routeId`, so changing category IDs starts a new request and cleans up the old one.
10. **How do `eq` and `maybeSingle` differ from local filter/find?** `eq` filters rows on the server before transfer. `maybeSingle` asks for zero or one category row, whereas A5 searched in bundled arrays already on the device.
11. **Why normalize IDs?** PostgreSQL generates numeric IDs while Expo Router route parameters are strings. Converting fetched IDs to strings gives consistent navigation and stable card keys.
12. **Why `Promise.all`?** Category detail and filtered products are independent reads, so they can run concurrently and the screen can handle both results together.
13. **Why separate loading, error, empty and not-found?** Each requires a different user response. A valid category with no products is not an API failure; an unknown ID is not a valid empty category.
14. **Why is the empty grid cell only UI?** It maintains equal-width columns for an odd count. It has no product identity, price, ADD action or database row and does not affect the count.
15. **Does ADD write to the database?** No. It only shows an Alert naming the selected product. Cart and checkout behavior belong to a later milestone.
