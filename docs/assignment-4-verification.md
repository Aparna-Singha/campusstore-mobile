# Assignment 4 verification

Official source: https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md#assignment-4--product-data-and-reusable-cards

## Implementation and rubric coverage

| Official criterion | Evidence | Status |
|---|---|---|
| Typed data and relationships (5) | Exact `Product` type, eight entries, valid `categoryId`s in `src/data/products.ts` | Source and data audit PASS |
| Filtering (5) | `products.filter(product => product.categoryId === id)` in the dynamic route | Source reviewed; phone interaction pending |
| Reusable typed component (6) | `ProductCard` shows image, two-line name, quantity, ₹ price and accessible ADD | Source reviewed; phone fit pending |
| Placeholder and regression (4) | Product-specific Alert, unknown ID fallback, A1–A3 Home/nav retained | Source reviewed; phone behavior pending |

The hostel category is a valid category with no products for Assignment 5. This milestone still uses `ScrollView` and `map`; `FlatList` is absent by design. Remote image URLs were checked for HTTP 200 during development; each card has a local fallback if an image fails.

## Verification

`npx tsc --noEmit` PASS; `npm run lint` PASS; `git diff --check` PASS; `npx expo export --platform android --output-dir /tmp/campusstore-a4-export` PASS. A data audit found five unique categories, eight unique products, two products in each of four categories, zero invalid `categoryId` values, and numeric prices throughout. `npx expo-doctor` ran 19/20; its only failure is the unchanged SDK alignment warning for `@expo/ui`, `expo` and `expo-router`. `npm audit` reports the same three moderate findings and no high or critical findings. Native product interaction was not independently run. Prior A1 phone testing does not verify A4 behavior. `npm audit` has the known three moderate Expo dependency-chain findings.

## Capture checklist

- `screenshots/assignment-4/`: a populated category with its matching product cards; a product-specific ADD Alert.
- `demo/assignment-4/`: 30–60 seconds showing category selection, filtered products, one ADD Alert, and Back.
- To run this exact snapshot later, check out its implementation commit in a separate worktree, run `npm ci` and `npx expo start`, then capture genuine device media.

Submission media and tag are pending. No grade is claimed.
