# Assignments 2–5: phone testing and genuine media

Use the existing CampusStore repository and your OnePlus Android phone. Keep `main` at Assignment 5 while viewing older milestones in separate sibling worktrees. Start only one Expo server at a time. The official instructions require **two screenshots and a 30–60 second demo for each assignment**. Capture the real app; do not reuse a later milestone's screen for an earlier submission.

| Milestone | Exact implementation commit | Capture worktree |
|---|---|---|
| Assignment 2 | `adbd5aab608e58c0079670da032da5bcc6aebeb4` | `../campusstore-a2-capture` |
| Assignment 3 | `b86a91905a0119ef842c3361849951e40b7e3de8` | `../campusstore-a3-capture` |
| Assignment 4 | `a50ff6d56da96706e42fb9625bf17fa58bd529f3` | `../campusstore-a4-capture` |
| Assignment 5 | `1a3aee9278d3297ee51b22978a80faafb9bd2b9d` | Current `main` |

## Safe setup for an older milestone

Run from `~/Documents/campusstore-mobile`, substituting the commit and directory from the table:

```bash
git status --short --branch
git worktree add --detach ../campusstore-a2-capture adbd5aab608e58c0079670da032da5bcc6aebeb4
cd ../campusstore-a2-capture
npm ci
EXPO_NO_DEV_MENU=1 npx expo start
```

Scan the QR code in Expo Go. If the phone cannot connect on the same network, stop the server and run `EXPO_NO_DEV_MENU=1 npx expo start --tunnel`. The environment option hides Expo Go's floating development Tools button for that launch. Use the appropriate A3/A4 SHA and directory for those milestones. For Assignment 5, stay in the original repo and run `EXPO_NO_DEV_MENU=1 npx expo start` on `main`.

After recording, transfer the genuine files from the phone into the **original main worktree** at `~/Documents/campusstore-mobile/screenshots/assignment-N/` and `~/Documents/campusstore-mobile/demo/assignment-N/`. Check actual formats with `file`; use `.png`, `.jpg`, or `.webp` only when it matches the image data, and keep the video as a genuine `.mp4`. Do not copy media into the detached capture worktree. When finished with A2, A3 or A4, stop Expo, then return safely:

```bash
cd ~/Documents/campusstore-mobile
git worktree list
git worktree remove ../campusstore-a2-capture
git status --short --branch
```

Use the corresponding directory for A3 or A4. Do not reset, amend or force-push the existing commits.

## Assignment 2 capture

Test: type `Notebook`, verify the preview and Clear button; enter only spaces and verify the preview disappears; clear the field; tap two different categories and verify each Alert names the tapped category. Confirm five cards fit and the original header remains.

- `screenshots/assignment-2/home-grid.png`: CampusStore Home with the category grid and empty search.
- `screenshots/assignment-2/search-preview.png`: `Notebook`, “Searching for: Notebook”, Clear and grid.
- `demo/assignment-2/demo.mp4`: 30–60 seconds: Home, type, whitespace behavior, Clear, scroll grid, tap a category and show its Alert.

## Assignment 3 capture

Test: tap at least two different categories and confirm each detail title; Back returns to Home; Home/Explore tabs and A2 search still work. Open `/category/999` if practical and confirm “Category not found.”

- `screenshots/assignment-3/home-grid.png`: Home grid before navigation.
- `screenshots/assignment-3/category-detail.png`: Selected category title and “Products coming next.”
- `demo/assignment-3/demo.mp4`: 30–60 seconds: Home search/grid, category tap, correct detail, Back and invalid ID if practical.

## Assignment 4 capture

Test: open two categories and confirm products differ; check two or more products per populated category, numeric prices shown with ₹, and a product-specific ADD Alert. Verify Back and invalid ID still work. Assignment 4 uses ScrollView and map, before FlatList.

- `screenshots/assignment-4/product-category.png`: A populated category with its product cards.
- `screenshots/assignment-4/add-alert.png`: ADD Alert naming the selected product.
- `demo/assignment-4/demo.mp4`: 30–60 seconds: select category, scroll its products, tap ADD, show named Alert, Back.

## Assignment 5 capture

Test: Home search and Clear, category navigation and Back, readable two-column product grid, category title/count, product-specific ADD Alert, valid empty **Hostel Essentials**, and distinct invalid `/category/999`. Confirm no card overflows on the phone.

- `screenshots/assignment-5/two-column-catalog.png`: Populated category, title/count and two product columns.
- `screenshots/assignment-5/empty-hostel.png`: Valid Hostel Essentials empty-state message. An additional invalid-ID screenshot may help.
- `demo/assignment-5/demo.mp4`: 30–60 seconds: Home search, category grid, two-column products, ADD Alert, empty hostel and Back.

## Publishing genuine media without changing history

The four implementation commits have already been pushed. Do not amend them to attach media. For Assignment 5, a normal new commit on `main` can add its media; create annotated `assignment-5` on that verified submission commit. For Assignments 2–4, create a separate submission branch from each exact implementation commit, add only that milestone's genuine media and any corresponding README links, then place its annotated tag on that branch's verified media commit. This keeps each tag's source at the right milestone without rewriting old commits or pointing every tag at the final app. Push those branches and tags normally after checking their contents. The implementation commits remain visible on `main`; submission branches are only for authentic milestone evidence.
