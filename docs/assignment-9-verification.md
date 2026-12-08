# Assignment 9 verification — live Home categories

Official specification: [Week 3 Assignment 9](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md#assignment-9--connect-expo-and-load-live-categories).

## Architecture and setup

`utils/supabase.ts` creates a guest-only SDK client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`. Only a publishable key is accepted. The app displays a readable configuration error if the values are missing or invalid. Copy `.env.example` to an ignored `.env`, fill it from the student's development project Connect/API Keys panel, and restart Expo. Never use a database password, secret key or service-role key in `EXPO_PUBLIC_*`.

Home queries `public.category` for `id,name,image` on mount, normalizes generated numeric IDs to strings, and retains the existing CategoryCard, controlled search preview, Clear button, forest-green/cream styling and tabs. Loading, request failure and zero-row results are distinct. The effect cleanup flag prevents a late response from updating an unmounted screen. No local category fallback is used.

**Temporary A9 bridge:** the category screen reads the selected live category by its generated numeric route ID, then matches the returned name to the original A5 local category to display its local products. This does not assume database IDs start at 1. A renamed category may temporarily show no local products until A10 removes the bridge. Home itself should show the renamed category immediately after remount. A10 will fetch products by `category_id` and remove both local arrays.

## Real acceptance tests to perform

1. Apply and verify A6–A8 in the student's development project, then configure `.env` with its URL and publishable key.
2. Open Home on Android. Confirm the five actual category rows appear with images and that tapping each seeded category navigates to the matching detail screen. Check Search preview, Clear, Home/Explore tabs and Back.
3. Change a category name or image in the development database, remount Home, and confirm Home shows the update. Restore the original name before testing A9's temporary local-product bridge.
4. Remove one `.env` value locally and confirm a readable configuration message; restore it without committing the file.
5. Simulate a failed read with network unavailable or a controlled test project and confirm an error state. Use a controlled empty catalogue to confirm the empty state. Do not delete the actual seed to manufacture evidence.

| Check | Status |
|---|---|
| Home fetch, ID normalization and conditional states reviewed | PASS — source review only |
| `npx expo install @supabase/supabase-js` | PASS — installed version 2.120.0 with package lock updated |
| `npx tsc --noEmit`, `npm run lint`, `git diff --check` | PASS — local checks |
| Android export | PASS — `npx expo export --platform android --output-dir /tmp/campusstore-a9-export` bundled 1,343 modules |
| Expo Doctor | FAIL — 19/20; pre-existing version alignment: `@expo/ui` 58.0.30 vs ~58.1.0, `expo` 58.1.0 vs ~58.1.1, `expo-router` 58.0.33 vs ~58.0.34 |
| `npm audit` | PASS with findings — 3 moderate, 0 high, 0 critical |
| Real Supabase Home data and backend-driven edit | BLOCKED — authorized project connection and local public configuration pending |
| Missing configuration, network error and empty response on device | STUDENT DEVICE TEST REQUIRED |
| Search, Clear, tabs, navigation and Back on current Android build | STUDENT DEVICE TEST REQUIRED |
| Two genuine screenshots and 30–60-second demo | STUDENT DEVICE TEST REQUIRED |

Save genuine Home/live-update screenshots under `screenshots/assignment-9/` and a 30–60-second phone recording under `demo/assignment-9/`. Exclude keys from captures. The checkpoint commit is distinct from a verified submission tag.
