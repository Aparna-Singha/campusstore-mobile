# CampusStore

CampusStore is a campus essentials browsing app for students at Scaler School of Technology, Bengaluru. It uses Expo SDK 58, React Native, TypeScript, Expo Router and a forest-green/cream design. Assignments 1–5 built the original local catalogue; Week 3 Assignments 6–10 prepare a read-only Supabase/PostgreSQL catalogue and migrate the same UI to live reads. Cart, checkout, authentication and payments are outside this project.

**Current verification boundary (9 December 2026):** the Week 3 SQL and app integration are committed as implementation checkpoints. The student reports A6 tables, constraints, RLS and rollback checks; A7 seed and SQL exercises; and A8 public GETs plus a denied HTTP 401 PATCH. Codex independently confirmed read-only public API GETs returning HTTP 200 with 5 categories and 15 products. Raw SQL/Postman results, effective grants and A9–A10 device behavior have not been independently reviewed. The local `.env` is ignored by Git; without valid configuration, the app shows a configuration error instead of sample arrays.

## Progressive history

| Assignment | Snapshot | Main addition |
|---|---|---|
| A1 | [assignment-1 tag](https://github.com/Aparna-Singha/campusstore-mobile/tree/assignment-1) | Static Home and approved branding |
| A2 | [adbd5aa](https://github.com/Aparna-Singha/campusstore-mobile/commit/adbd5aab608e58c0079670da032da5bcc6aebeb4) | Controlled search, Clear and category cards |
| A3 | [b86a919](https://github.com/Aparna-Singha/campusstore-mobile/commit/b86a91905a0119ef842c3361849951e40b7e3de8) | Tabs and dynamic category route |
| A4 | [a50ff6d](https://github.com/Aparna-Singha/campusstore-mobile/commit/a50ff6d56da96706e42fb9625bf17fa58bd529f3) | Typed local products and reusable ProductCard |
| A5 | [1a3aee9](https://github.com/Aparna-Singha/campusstore-mobile/commit/1a3aee9278d3297ee51b22978a80faafb9bd2b9d) | Two-column FlatList and empty/unknown states |
| A6 | [620fd63](https://github.com/Aparna-Singha/campusstore-mobile/commit/620fd637c6cbf6e6ad5564dd7d8405f977742a6f) | First-time relational schema checkpoint |
| A7 | [39ebacd](https://github.com/Aparna-Singha/campusstore-mobile/commit/39ebacd6567380d6e038ac8febbad651aab39b76) | Rerunnable campus seed and SQL exercises checkpoint |
| A8 | [b5db40d](https://github.com/Aparna-Singha/campusstore-mobile/commit/b5db40d1fcedb6bffa110cc22868d5d0df0268cf) | Read-only security SQL and sanitized Postman checkpoint |
| A9 | [65a464c](https://github.com/Aparna-Singha/campusstore-mobile/commit/65a464c3137b64d5ffaa1f83f4c52e4027a35d0b) | Supabase SDK and live Home category source checkpoint |
| A10 | [379423f](https://github.com/Aparna-Singha/campusstore-mobile/commit/379423f770cdac8b82bd28bfcc6b47607b41ad0f) | Server-filtered live products and odd-row grid checkpoint |

Only the original `assignment-1` tag exists. A2–A5 media and A6–A10 backend/media evidence are incomplete, so no additional submission tag is claimed. Earlier commits and the A1 tag remain unchanged.

## Database setup and security

Use a **student-owned development project**, never the instructor's or a production project. Inspect its Table Editor, SQL Editor, Data API settings, roles, grants and RLS before applying anything. The files assume an empty catalogue in `public`:

1. [`database/schema.sql`](database/schema.sql) creates exactly `public.category` and `public.products`. Run it **once on a fresh project**; it is intentionally not a rerunnable migration and never drops tables or rows.
2. [`database/seed.sql`](database/seed.sql) inserts five original campus categories and 15 products. Its unique-key conflict handling prevents duplicate seed rows on reruns and resolves generated category IDs by name. For the manual Table Editor exercise, run its first transaction, insert Campus Sticky Notes in Table Editor, then run its second transaction.
3. [`database/queries.sql`](database/queries.sql) lists categories/products, filters by category, searches with ILIKE, finds prices below ₹100, sorts by price, joins category names, counts empty categories with LEFT JOIN, and performs a targeted image update with verification.
4. After inspecting existing policies and privileges, [`database/permissions.sql`](database/permissions.sql) enables RLS, grants only SELECT to `anon` and `authenticated`, and creates two SELECT policies. It stops for review if unexpected policies or effective write privileges remain. Inspect its actual verification output before claiming read-only access.

`category.id` and `products.id` are generated numeric primary keys. Each product requires a `category_id` foreign key to one category; a category can have many products and cannot be deleted while referenced. Price uses `numeric(10,2)` with a nonnegative check, while quantity is text such as `750 ml`. Product availability defaults to true; the public product SELECT policy is intended to hide unavailable rows. The proposed fresh seed has product counts 4/4/4/3/0, leaving Hostel Essentials empty. Codex observed 5 categories and 15 products through the public API on 9 December 2026; the per-category distribution has not been independently checked.

Data API exposure makes a table addressable over HTTP; GRANT permits an operation; RLS decides which rows that operation can see. A publishable key identifies the project and is safe to bundle only because grants and RLS enforce access. Database passwords, secret keys and service-role keys must never enter app code, `.env`, Postman exports or screenshots. The sanitized [Postman collection](evidence/assignment-8/postman-collection.json) uses empty URL/key placeholders and covers guest GETs, filtered/sorted requests and a controlled denied no-op PATCH followed by a price recheck. See [A8 verification](docs/assignment-8-verification.md) for the required security proof.

## Configure and run the app

Install Node.js 22 and npm. Copy [`.env.example`](.env.example) to `.env`, then enter the **student development** project URL and **publishable** key from Supabase Connect/API Keys. Only these public variables are accepted:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_KEY=
```

`.env` is Git-ignored. Expo embeds `EXPO_PUBLIC_*` values in the mobile bundle, so never put a privileged credential there. Restart Metro after changing `.env`.

```bash
npm ci
npx expo start
```

Open the QR code in a compatible Expo Go app on Android. If local networking fails, `npx expo start --tunnel` may help. This app uses only guest reads and does not add auth storage, cart state or checkout behavior.

## App data flow

Home mounts → `utils/supabase.ts` guest client → `category` SELECT (`id,name,image`) → numeric IDs normalized to strings → existing CategoryCard grid → `/category/[id]` route. The controlled search input remains a **preview** with a Clear button; it does not query products.

The dynamic screen queries category detail by ID with `maybeSingle()` and products with server-side `eq('category_id', routeId)` in `Promise.all`. It normalizes product IDs and numeric prices, formats ₹ prices, and renders the existing ProductCard in a two-column FlatList. A keyed view and effect cleanup prevent old route responses from appearing after navigation. A layout-only empty View keeps an odd last row aligned without becoming a product, count or ADD target. ADD still shows an Alert naming the exact product; it makes no database write.

The UI distinguishes loading, missing configuration, request failure, invalid ID, unknown category, valid empty category and populated category. External HTTPS images may fail or change; cards fall back to the existing app icon. Seven seed images are clearly labeled PNG placeholders until actual product photos are supplied.

```text
database/                     schema, seed, queries and permissions SQL
utils/supabase.ts             guest-only client from public Expo variables
src/app/(tabs)/               Home and Explore tabs
src/app/category/[id].tsx     live category detail and filtered products
src/components/              reusable CategoryCard and ProductCard
src/types/                   normalized Category and Product models
docs/                        verification, viva, review and capture guides
screenshots/, demo/           real media locations; Week 3 media pending
evidence/assignment-8/        sanitized Postman collection
```

## Verification and submission evidence

At the A9 and A10 checkpoints, TypeScript, lint and Android export passed. Expo Doctor completed 19/20 after A10, with SDK 58 version alignment warnings for `@expo/ui`, `expo` and `expo-router`. `npm audit` reported three moderate and no high or critical findings. See [Week 3 final review](docs/WEEK3-FINAL-REVIEW.md) and the [A6](docs/assignment-6-verification.md), [A7](docs/assignment-7-verification.md), [A8](docs/assignment-8-verification.md), [A9](docs/assignment-9-verification.md) and [A10](docs/assignment-10-verification.md) reports for exact outcomes and pending live tests.

Assignment 1 was tested by the student on a physical OnePlus Android phone. Codex reviewed the genuine media but did not run that phone. The A1 Home screenshot predates the status bar correction and shows Expo Go's Tools button; the student reported that the current app has dark status icons without that button.

<img src="screenshots/assignment-1-home.webp" alt="Assignment 1 CampusStore Home" width="280" />
<img src="screenshots/assignment-1-search.webp" alt="Assignment 1 search and footer" width="280" />

[Watch the A1 demo](demo/assignment-1-demo.mp4) (31.62 seconds). Genuine A2–A5 media remains pending; see their [capture guide](docs/ASSIGNMENTS-2-5-MEDIA-CAPTURE.md). Genuine A6–A10 screenshots and 30–60-second demos are also pending; use the [Week 3 capture guide](docs/WEEK3-MEDIA-CAPTURE.md). No placeholder directory or prior screenshot is represented as new evidence.
