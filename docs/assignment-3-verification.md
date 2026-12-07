# Assignment 3 verification

Official source: https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md#assignment-3--category-navigation

## Implementation and rubric coverage

| Official criterion | Evidence | Status |
|---|---|---|
| Navigation layouts (5) | Root `Stack`, existing `(tabs)` navigator, detail route outside tabs | Source reviewed; device Back test pending |
| Dynamic route (5) | One `src/app/category/[id].tsx` for all IDs | Source reviewed |
| Router and params (5) | `useRouter().push` in Home callback and typed `useLocalSearchParams` | Source reviewed; phone tap test pending |
| Lookup and fallback (3) | `categories.find`, title fallback and distinct “Category not found” view | Source reviewed; direct invalid URL test pending |
| Demo (2) | Capture checklist below | Pending genuine recording |

The detail intentionally says “Products coming next.” Assignment 4 product cards and filtering are absent. A1 Home content and A2 search/grid remain in place.

## Verification

`npx tsc --noEmit` PASS after `npx expo customize tsconfig.json` refreshed typed routes; `npm run lint` PASS; `git diff --check` PASS; Android export PASS (`/tmp/campusstore-a3-export`). `npx expo-doctor` ran 19/20 with the same pre-existing version mismatch for `@expo/ui`, `expo` and `expo-router`; no dependency was changed. `npm audit` reports three moderate findings and no high or critical findings. Native interaction is not independently verified for this milestone. Prior A1 phone evidence does not establish A3 navigation. The known audit findings are three moderate issues in `minimatch`, `@expo/fingerprint` and `expo`.

## Capture checklist

- `screenshots/assignment-3/`: Home grid and a selected category detail.
- `demo/assignment-3/`: 30–60 seconds showing a category tap, correct title, Back to Home, and `/category/999` fallback if practical.
- To run this exact snapshot later, check out its implementation commit in a separate worktree, run `npm ci` and `npx expo start`, then capture genuine device media.

Submission media and tag are pending. No grade is claimed.
