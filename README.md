# CampusStore

CampusStore is a campus essentials browsing app for students at Scaler School of Technology in Bengaluru. It is one Expo, React Native and TypeScript project built through five progressive assignments. The approved forest-green and cream Home design remains the foundation.

## Assignment progression

| Milestone | Features |
|---|---|
| [Assignment 1](https://github.com/Aparna-Singha/campusstore-mobile/tree/assignment-1) | Static Home, campus header, search area and category introduction |
| [Assignment 2](https://github.com/Aparna-Singha/campusstore-mobile/commit/adbd5aab608e58c0079670da032da5bcc6aebeb4) | Controlled search, Clear button, preview and typed category grid with Alerts |
| [Assignment 3](https://github.com/Aparna-Singha/campusstore-mobile/commit/b86a91905a0119ef842c3361849951e40b7e3de8) | Root Stack, dynamic category route and invalid-ID fallback |
| [Assignment 4](https://github.com/Aparna-Singha/campusstore-mobile/commit/a50ff6d56da96706e42fb9625bf17fa58bd529f3) | Typed products, category filtering, reusable cards and product-specific ADD Alerts |
| [Assignment 5](https://github.com/Aparna-Singha/campusstore-mobile/commit/1a3aee9278d3297ee51b22978a80faafb9bd2b9d) | Two-column FlatList, category title/count, valid empty category and final regression |

Each numbered implementation was committed separately on `main`. Tags `assignment-2` through `assignment-5` await genuine screenshots and demos for their corresponding submission snapshots; `assignment-1` is already tagged. No later features were placed in an earlier implementation commit.

## Navigation and data

Home shows the controlled search and category grid. Pressing a category opens `/category/[id]` above the Home/Explore tabs; Back returns to Home. Four categories have two products each. The valid Hostel Essentials category is empty, while an unknown ID shows “Category not found.” ADD names the selected product in a placeholder Alert; there is no cart or checkout.

`Category` has `id`, `name` and `image` string fields. `Product` has `id`, `categoryId`, `name`, numeric `price`, `quantity` and `image`. A product belongs to a category when `product.categoryId === category.id`. The Home preview does not filter items.

```text
src/app/_layout.tsx             Root Stack and status bar
src/app/(tabs)/                Home and Explore tabs
src/app/category/[id].tsx      Dynamic category screen
src/components/                CategoryCard and ProductCard
src/data/                      Typed categories and products
assets/                        App icons and splash assets
screenshots/                   A1 media and A2–A5 capture folders
demo/                          A1 video and A2–A5 capture folders
docs/                          Milestone verification, viva and final review
```

## Run and check

Install Node.js 22 and npm, then run:

```bash
npm ci
npx expo start
```

Open the QR code in a compatible Expo Go app on an Android phone. For connection trouble, use `npx expo start --tunnel`. If Expo Go does not support the SDK, use an SDK 58 development build.

```bash
npx tsc --noEmit
npm run lint
npx expo-doctor
npx expo export --platform android --output-dir /tmp/campusstore-export
```

Test Home search with text, whitespace and Clear; tap each category; check Back, product filtering and each ADD Alert; open Hostel Essentials for the empty state and `/category/999` for the invalid state. See the [final review](docs/FINAL-ASSIGNMENT-REVIEW.md) for actual verification outcomes and remaining device checks.

## Submission evidence

Assignment 1 was tested by the student on a physical OnePlus Android phone. Codex verified its media but did not run the phone. The Home screenshot below predates the status bar contrast correction and still shows Expo Go's Tools button; the student confirmed the current app has dark status icons without that button.

<img src="screenshots/assignment-1-home.webp" alt="Assignment 1 CampusStore Home" width="280" />
<img src="screenshots/assignment-1-search.webp" alt="Assignment 1 search and footer" width="280" />

[Watch the Assignment 1 demo](demo/assignment-1-demo.mp4) (31.62 seconds)

Genuine screenshots and 30–60 second demos for Assignments 2–5 are pending. Capture instructions are in the [media capture guide](docs/ASSIGNMENTS-2-5-MEDIA-CAPTURE.md) and each milestone's verification document. No later milestone media is represented by Assignment 1 files.

## Change summary

The project grew from a static Home into a typed browsing experience. Assignments 2–5 added controlled search, data-driven categories, dynamic routing, reusable product cards, and a two-column FlatList with clear empty and invalid states. The app uses native React Native components, Expo Router and StyleSheet, without a backend, cart or external UI library.

## Week 3 checkpoint — Assignment 6

[`database/schema.sql`](database/schema.sql) prepares two PostgreSQL tables for a student-owned Supabase development project. One `category` can have many `products`; each product requires a valid category foreign key. Generated numeric IDs, non-null fields, unique category names, nonnegative numeric prices, restricted category deletion and RLS protect the catalogue structure. The SQL is for first-time execution after inspecting the target project. It has not been applied to a live database yet. See [Assignment 6 verification](docs/assignment-6-verification.md). The mobile app still uses the Assignment 5 local arrays at this checkpoint.

## Week 3 checkpoint — Assignment 7

[`database/seed.sql`](database/seed.sql) prepares five CampusStore categories and 15 products without assuming numeric IDs or duplicating records on rerun. [`database/queries.sql`](database/queries.sql) contains the required filters, ILIKE search, price sort, JOIN, LEFT JOIN counts and a targeted image update. The proposed fresh distribution is 4/4/4/3/0, preserving an odd row and empty Hostel Essentials. Database execution and the Table Editor exercise remain pending; see [Assignment 7 verification](docs/assignment-7-verification.md). The app still uses its A5 local catalogue at this checkpoint.

## Week 3 checkpoint — Assignment 8

[`database/permissions.sql`](database/permissions.sql) prepares SELECT-only grants and RLS policies for the catalogue, with unavailable products hidden and unexpected policies or effective writes treated as a stop condition. The [sanitized Postman collection](evidence/assignment-8/postman-collection.json) uses empty project URL/key placeholders and includes guest reads plus a controlled denied-write check. Actual API exposure, privileges, requests and responses require the student's Supabase development project; see [Assignment 8 verification](docs/assignment-8-verification.md). The mobile app still uses local arrays at this checkpoint.

## Week 3 checkpoint — Assignment 9

Home now reads category rows from Supabase through a guest-only client configured with the ignored `.env` values shown in [`.env.example`](.env.example). It keeps the approved design, search preview and CategoryCard navigation while showing separate loading, configuration, request-error and empty states. The dynamic route reads its live category detail and temporarily maps the returned name to A5 local products; a renamed category can lose that temporary product match until A10 replaces it. Backend-driven and phone behavior are pending real testing. See [Assignment 9 verification](docs/assignment-9-verification.md).
