# CampusStore final assignment review

Official specification: https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md. This is one repository with sequential implementation commits. The figures below are maximum marks, not grades awarded.

| Assignment | Maximum marks | Implementation evidence | Verification | Media and tag |
|---|---:|---|---|---|
| 1 | 20 | Static Home, safe area, TextInput, ScrollView and StyleSheet in `src/app/(tabs)/index.tsx` | Student tested on a physical OnePlus Android phone; Codex checked source and bundle | Two genuine screenshots and 31.62 s demo; annotated `assignment-1` tag at `85635c0` |
| 2 | 20 | Controlled search, preview, Clear, typed `Category[]`, `CategoryCard`, grid and Alerts in Home, `src/data/categories.ts`, `src/components/CategoryCard.tsx` | TypeScript, lint, diff and Android export pass; native interaction pending | Genuine A2 media pending; implementation commit `adbd5aa`; tag deferred |
| 3 | 20 | Root Stack and tabs, `router.push`, typed `[id]` route, `find` and invalid fallback in Home and `src/app/category/[id].tsx` | TypeScript, lint, diff and Android export pass; native navigation pending | Genuine A3 media pending; implementation commit `b86a919`; tag deferred |
| 4 | 20 | Exact `Product` type, eight products across four categories, reusable `ProductCard`, `filter`, ScrollView/map and ADD Alert | TypeScript, lint, diff, data audit and Android export pass; native product interaction pending | Genuine A4 media pending; implementation commit `a50ff6d`; tag deferred |
| 5 | 20 | `FlatList` data/renderItem/keyExtractor, `numColumns={2}`, columnWrapperStyle, header, valid empty and separate invalid state in category route | TypeScript, lint, diff and Android export pass; native regression pending | Genuine A5 media pending; implementation commit `1a3aee9` on `main`; tag deferred |
| **Total** | **100** | Source requirements reviewed | No grade claimed | Four later submissions need media |

## Code and data regression

- A1: CampusStore branding, tagline, Scaler School of Technology location, safe area, native text and Home/Explore tabs remain.
- A2: `searchQuery` controls the input. Clear is shown only when nonempty. Whitespace-only input hides the trimmed preview. Five unique categories are mapped into the grid; Home does not filter by search text.
- A3: A category press pushes `/category/[id]`. The route uses typed params and `categories.find`; an unknown ID displays “Category not found.” The root Stack provides Back above the tabs.
- A4: Eight unique products have numeric prices. Four categories each have two matching products, every `categoryId` is valid, and `ProductCard` sends its product to an ADD Alert. The A4 commit used ScrollView/map, before A5 introduced FlatList.
- A5: The final route renders `categoryProducts` with two FlatList columns, stable IDs, a title/count header, and an empty message for valid `hostel`. Invalid IDs take a separate screen branch. No cart, backend, storage or checkout exists.

The data counts and relationships were checked by loading the TypeScript data modules with TypeScript's transpiler. Source review and Android bundles support these findings; they do not independently prove tap behavior or phone layout.

## Automated checks and environment

A2, A3, A4 and A5 each passed `npx tsc --noEmit`, `npm run lint`, `git diff --check`, and an Android `npx expo export` into `/tmp`. Typed Router declarations were refreshed for A3 with `npx expo customize tsconfig.json` before the passing typecheck. `npx expo-doctor` ran at every milestone and reported 19/20: installed `@expo/ui` 58.0.30 versus expected ~58.1.0, `expo` 58.1.0 versus ~58.1.1, and `expo-router` 58.0.33 versus ~58.0.34. These packages were part of the A1 baseline; no dependency was changed for A2–A5. `npm audit` at every milestone reported the existing three moderate findings in `minimatch`, `@expo/fingerprint` and `expo`, with no high or critical findings. A native Android device or emulator was not connected to Codex for A2–A5.

## Remaining evidence and submission steps

Capture two genuine phone screenshots and a 30–60 second demo for each later milestone, following [the media capture guide](ASSIGNMENTS-2-5-MEDIA-CAPTURE.md) and each corresponding verification checklist. Use separate Git worktrees at the exact implementation commits for A2–A4 so screenshots show that milestone's features only. A5 can be captured from current `main`. Verify search/Clear/preview, category-specific navigation and Back, product-specific ADD alerts, two readable columns, valid empty hostel and unknown `/category/999` on the phone.

The Assignment 2–5 annotated tags are deferred until the intended submission snapshots have genuine media. Do not move Assignment 1 or attach later media by rewriting past commits. Use safe follow-up commits or a separate submission artifact workflow; verify each tag points to the corresponding implementation state before submitting. The verified implementation commits were pushed sequentially to the student-owned repository. This review does not claim complete A2–A5 submission evidence or a guaranteed score.
