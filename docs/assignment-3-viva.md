# Assignment 3 viva guide

- Expo Router turns `src/app/category/[id].tsx` into one route for all category IDs. The root `Stack` in `src/app/_layout.tsx` places it above the Home/Explore tabs, so Back returns to the tab screen.
- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` only inside the category press callback. Calling it during render would navigate immediately.
- `useLocalSearchParams<{ id: string }>()` reads the route ID. `categories.find` returns one matching category or `undefined`.
- The detail uses `category?.name ?? 'Category'` for a safe header title. If the ID is unknown, the screen says “Category not found.” It never shows an unrelated category.
- `find` is right here because one route ID identifies one category. Assignment 4 will use `filter` to get several products for that category.
- A controlled TextInput, Clear button, preview and category grid from Assignment 2 remain on Home. The detail is still a placeholder; product cards begin in Assignment 4.

**Viva practice:** Explain how pressing “Campus Snacks” passes its ID, how Back works, and what happens at `/category/999`.
