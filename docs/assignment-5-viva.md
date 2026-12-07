# Assignment 5 viva guide

1. **Why use `Text` inside `View`?** React Native `View` lays out children; visible strings belong in `Text`.
2. **What is a controlled `TextInput`?** Home binds `value={searchQuery}` and updates it with `onChangeText={setSearchQuery}`. The React state owns what appears.
3. **Why type `Category[]` and `Product[]`?** TypeScript checks that each entry has the required fields and that prices are numbers.
4. **Why does `product.categoryId` refer to `category.id`?** It links each product to its category, letting one route show only matching products.
5. **What happens for an unknown ID?** `categories.find` returns `undefined`, so `src/app/category/[id].tsx` displays “Category not found.”
6. **Why call `router.push` inside the press callback?** Navigation should happen after the user taps a category, not while Home renders.
7. **Why `find` for categories and `filter` for products?** One ID identifies one category; several products can share that ID.
8. **What do `renderItem` and `keyExtractor` do?** `renderItem` receives an object containing a product as `item`; `keyExtractor` returns the product's stable `id`.
9. **Why `FlatList` instead of `ScrollView` plus `map`?** `FlatList` renders visible rows as needed, which scales better when the catalog grows. Its `numColumns={2}` creates the final grid.
10. **Why is ADD only an Alert?** The class scope ends at a product-specific placeholder. Cart state and checkout were not taught or required.

The valid `hostel` category has no products, so `ListEmptyComponent` explains the empty shelf. An unknown ID takes a different branch before the list. The root Stack preserves Back, and the Home/Explore tabs remain.
