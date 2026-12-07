# Assignment 2 verification

Official source: https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md#assignment-2--interactive-home--data-driven-categories

## Implementation and rubric coverage

| Official criterion | Evidence | Status |
|---|---|---|
| Controlled state (5) | `useState`, `value`, `onChangeText`, conditional Clear and trimmed preview in `src/app/(tabs)/index.tsx` | Source reviewed; native interaction pending |
| TypeScript model (4) | Exact `Category` type and five `Category[]` entries in `src/data/categories.ts` | Source reviewed |
| Reusable card and callback (5) | Native accessible `CategoryCard`, image and per-category Alert callback | Source reviewed; tap behavior needs phone check |
| Responsive grid (4) | `categories.map` with `category.id`, `flexWrap` and two-column card width | Source reviewed; small-phone fit needs phone check |
| Demo (2) | Capture checklist below | Pending genuine recording |

A1 branding, location, search area, category introduction, safe area and tabs remain. Assignment 3 navigation and product filtering are absent. All five image URLs returned HTTP 200 during development; the card also falls back to a local app asset if loading fails.

## Verification

Local checks: `npx tsc --noEmit` PASS; `npm run lint` PASS; `npx expo-doctor` 19/20, with one baseline version-mismatch warning (`@expo/ui` 58.0.30 versus expected ~58.1.0, `expo` 58.1.0 versus ~58.1.1, `expo-router` 58.0.33 versus ~58.0.34). No dependency change was made. `git diff --check` PASS; `npx expo export --platform android --output-dir /tmp/campusstore-a2-export` PASS. The first export failed while a temporary `node_modules` symlink was used, and a later export failed when `assets/images/icon.png` could not be read. Restoring the original icon bytes from Git and using the normal local dependency directory resolved both local environment issues; the final export succeeded. Physical Android interaction was not independently run for Assignment 2. Existing A1 phone and media evidence do not count as A2 evidence. `npm audit` reports the existing three moderate findings in `minimatch`, `@expo/fingerprint` and `expo`, with no high or critical findings.

## Capture checklist

- `screenshots/assignment-2/`: Home with the five-card grid; a second screenshot with `Notebook`, the preview and Clear button.
- `demo/assignment-2/`: 30–60 seconds showing typing, whitespace preview behavior, Clear, a category-specific Alert and the grid.
- To run this exact milestone later: check out the Assignment 2 implementation commit in a separate worktree, run `npm ci` and `npx expo start`, and capture genuine device media. Do not replace Assignment 1 media.

Submission media is pending. This document does not claim full marks or independent native acceptance.
