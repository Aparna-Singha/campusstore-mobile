# Assignment 4 viva guide

- `src/data/products.ts` exports the exact `Product` type and `Product[]`. Prices stay numeric so the UI can format them as `₹` plus the number; the data does not store a formatted price string.
- Each `product.categoryId` matches a `category.id` in `src/data/categories.ts`. That relationship connects a product to one category. The hostel category intentionally has no products for Assignment 5's valid empty state.
- `src/app/category/[id].tsx` uses `categories.find` because it needs one category, then `products.filter` because several products may belong to that category. `ScrollView` and `map` render the matching cards in this milestone; `FlatList` comes next.
- `ProductCard` receives a typed `product` and `onAdd: (product: Product) => void`. It shows an image, a two-line maximum name, quantity, numeric price with a ₹ symbol, and an accessible ADD button.
- ADD calls the callback with the actual product. The category screen shows an Alert naming that product and saying the cart is coming soon. There is no cart state, checkout or storage because those are outside the syllabus.
- Unknown category IDs still show “Category not found.” Back returns to Home, where controlled search and the category grid remain.

**Viva practice:** Explain why `find` and `filter` have different jobs, how an ADD press gets the selected product, and why its price is a number.
