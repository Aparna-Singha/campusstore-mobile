# Assignment 5 verification

Official source: https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md#assignment-5--complete-campusstore-browsing-experience

## Implementation and rubric coverage

| Official criterion | Evidence | Status |
|---|---|---|
| FlatList and stable keys (7) | `data={categoryProducts}`, `renderItem`, `keyExtractor={(item) => item.id}` | Source reviewed; phone interaction pending |
| Grid and header (4) | `numColumns={2}`, `columnWrapperStyle`, two-column wrapper and `ListHeaderComponent` with title/count | Source reviewed; phone fit pending |
| Empty/invalid states (4) | Valid `hostel` uses `ListEmptyComponent`; unknown `/category/999` shows a separate fallback | Source and data reviewed; phone test pending |
| Quality, regression and demo (5) | A1 Home, A2 search, A3 navigation, A4 product cards and ADD Alert preserved | Source regression reviewed; demo pending |

## Verification

`npx tsc --noEmit` PASS; `npm run lint` PASS; `git diff --check` PASS; `npx expo export --platform android --output-dir /tmp/campusstore-a5-export` PASS. `npx expo-doctor` ran 19/20; the one failure is the same version alignment warning for unchanged `@expo/ui`, `expo` and `expo-router`. `npm audit` reports three moderate findings and no high or critical findings. Native runtime for Assignments 2–5 has not been independently observed. A1 phone testing does not establish A5 behavior. Known audit findings remain three moderate Expo dependency-chain issues.

## Capture checklist

- `screenshots/assignment-5/`: populated two-column catalog and the valid empty hostel category or invalid route.
- `demo/assignment-5/`: 30–60 seconds showing Home search, category navigation, two-column products, an ADD Alert, empty hostel state, invalid ID if practical, and Back.
- Run `npm ci` and `npx expo start` on the current `main` source for genuine phone media.

Submission media and tag are pending. No grade is claimed.
