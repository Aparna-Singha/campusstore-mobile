# Assignment 10 verification — live product catalogue

Official specification: [Week 3 Assignment 10](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md#assignment-10--complete-the-live-product-catalogue).

## Source implementation

Home loads live `category` rows. `/category/[id]` reads the typed route parameter, rejects malformed or out-of-range PostgreSQL bigint IDs, and sends two independent Supabase reads in `Promise.all`: `category` by `id` with `maybeSingle()`, and `products` with server-side `eq('category_id', routeId)`. Both queries select explicit fields. A keyed route view resets old state when the ID changes, while effect cleanup ignores late responses from a previous view. Numeric database IDs become strings for navigation and product prices become JavaScript numbers.

The screen distinguishes invalid route ID, missing configuration, loading, API/network error, unknown numeric category, valid empty category, and populated category. It retains the original forest-green/cream styling, Back navigation, two-column FlatList, real category name and product count, ProductCard, and exact-product ADD Alert. An odd number of products gets one layout-only empty View; it is not part of the database, not counted, not an ADD target, and is not exposed as a catalogue item. The A5 local data files and runtime imports have been removed.

The mobile client uses only a publishable key. Product images come from HTTPS URLs in the database. External hosts can change, block requests or return unavailable images; ProductCard falls back to the existing app icon when a remote image fails. Seven seed images are labeled PNG placeholders pending real product photography.

## Live acceptance checklist

Use the student's authorized development project after A6–A8 security checks and `.env` setup. Capture actual outcomes rather than marking this list complete from source inspection.

1. Open all five Home categories. Verify each populated category shows only its own products and correct count; Hostel Essentials shows the valid empty state.
2. Open `/category/999` (if absent) for “Category not found”, and a malformed route for “Invalid category ID”. Disconnect the network to verify request error is distinct from empty catalogue.
3. In the development database, change one product name, price or image and reopen its category; verify the app updates. Restore the original value if this was only a test.
4. Insert one new valid product through an authorized method and reopen its category; verify it appears without a source edit. Remove this test row afterward only if it was created solely for testing.
5. Verify the three-product hydration category keeps two equal-width columns and its displayed count remains three.
6. Test Back, Home/Explore tabs, search preview, Clear, and ADD alerts for several exact product names. Confirm ADD does not write to the database or create cart state.
7. Record actual phone screenshots and a 30–60-second demo. Do not show the publishable key, admin session or other credentials.

| Check | Status |
|---|---|
| Query/filter/state/grid source review | PASS — local source review |
| `npx tsc --noEmit`, `npm run lint`, `git diff --check` | PASS — executed locally |
| Android export | PASS — `npx expo export --platform android --output-dir /tmp/campusstore-a10-export` bundled 1,341 modules |
| Expo Doctor | FAIL — 19/20, same pre-existing SDK 58 alignment warnings for `@expo/ui`, `expo`, `expo-router` |
| `npm audit` | PASS with findings — 3 moderate, 0 high, 0 critical |
| Live category filtering and backend edits | BLOCKED — authorized Supabase connection/configuration pending |
| Android device behavior and interaction | STUDENT DEVICE TEST REQUIRED |
| Genuine screenshots and 30–60-second demo | STUDENT DEVICE TEST REQUIRED |

Save a populated grid and empty-category or ADD Alert screenshot under `screenshots/assignment-10/`, and the recording under `demo/assignment-10/`. The implementation checkpoint remains separate from a verified submission tag.
