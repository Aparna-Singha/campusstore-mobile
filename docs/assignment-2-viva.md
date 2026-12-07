# Assignment 2 viva guide

- `src/app/(tabs)/index.tsx` uses `useState('')` to hold `searchQuery`. `TextInput` is controlled because `value={searchQuery}` displays that state and `onChangeText={setSearchQuery}` updates it.
- The Clear `Pressable` appears only when `searchQuery.length > 0`; pressing it sets the query to an empty string. The preview uses `trim()` so whitespace alone shows no preview. This milestone does not filter categories or products.
- `src/data/categories.ts` defines the exact `Category` fields and a `Category[]` array. The type catches misspelled or missing fields, while stable `id` values give React reliable keys.
- `CategoryCard` receives one category and an `onPress` callback. It renders a native `Image`, name and accessible `Pressable`. The Home screen maps all categories into a two-column Flexbox grid. It uses an Alert with the selected category name; navigation begins in Assignment 3.
- React Native uses `Text` for visible strings because `View` is a layout container, not a text node.

**Viva practice:** Explain what happens after typing `Notebook`, clearing it, typing spaces, and pressing a category. Point to the exact state binding, callback and `categories.map` expression.
