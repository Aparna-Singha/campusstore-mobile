# CampusStore

CampusStore is a campus essentials browsing app built with Expo, React Native, Expo Router and TypeScript. This repository will grow through five progressive assignments. Assignment 1 is the static Home foundation.

## Assignment 1

The Home screen shows CampusStore branding, the Scaler School of Technology location, an uncontrolled search input, and an introduction to campus categories. It uses native `View`, `Text`, `TextInput`, `ScrollView`, `SafeAreaView`, Flexbox and `StyleSheet.create`. Search results and category cards belong to later assignments.

## Structure

```text
src/app/_layout.tsx             Root router layout
src/app/(tabs)/_layout.tsx      Existing Home/Explore tab structure
src/app/(tabs)/index.tsx        CampusStore Home
src/app/(tabs)/explore.tsx      Minimal static Explore screen
src/components/                Reserved for Assignment 2
src/data/                      Reserved for Assignment 2
assets/                        App icons and splash assets
screenshots/                   Two genuine device screenshots
demo/                          Assignment 1 screen recording
docs/                          Viva and verification notes
```

## Run

Install Node.js 22 and npm, then run:

```bash
npm ci
npx expo start
```

Install Expo Go on a compatible Android phone, connect it to the same network as the computer, and scan the QR code. If local network discovery fails, run `npx expo start --tunnel`. If Expo Go does not support this SDK on the device, use an SDK 58 development build through Expo's build service.

## Assignment 1 change summary and verification

Replaced the generated demonstration screens with the CampusStore Home and a minimal Explore screen. Organized routes under `src/app/(tabs)` and reserved component and data folders for future milestones. The Home screen remains a static Assignment 1 foundation.

TypeScript, lint, Expo Doctor (20/20), `git diff --check`, and Android bundle export passed locally. The student reports successful physical OnePlus Android testing in Expo Go: Home and tabs load, branding and location are visible, search accepts `Notebook`, scrolling works, the footer clears the tab bar, and the current status bar icons are readable. Codex reviewed the source and media but did not independently run the phone. `npm audit` reports three moderate findings in the existing Expo dependency chain; see the [verification report](docs/assignment-1-verification.md).

## Screenshots and demo

These are genuine phone captures. The Home capture predates the status bar contrast correction and still includes Expo Go's Tools button; the student confirmed the current app shows dark icons without that button. The Search capture shows typed text, the category section, information panel, and footer.

<img src="screenshots/assignment-1-home.webp" alt="CampusStore Home screen" width="280" />
<img src="screenshots/assignment-1-search.webp" alt="CampusStore search and footer" width="280" />

[Watch the Assignment 1 demo](demo/assignment-1-demo.mp4) (31.62 seconds)

## Milestone

The Assignment 1 milestone is the annotated [`assignment-1` tag](https://github.com/Aparna-Singha/campusstore-mobile/tree/assignment-1). The same repository will be extended through the later assignments.

## Assignment 2 change summary

Home now has controlled search, a conditional Clear button, a trimmed search preview and five typed campus categories displayed through reusable cards. Category taps show a category-specific Alert. Genuine Assignment 2 screenshots and demo remain to be captured on a phone; see [verification notes](docs/assignment-2-verification.md).

## Assignment 3 change summary

Category cards now open a typed dynamic category route in the root Stack. The detail displays the selected category and a product placeholder, while unknown IDs show a safe fallback. Home search and tabs remain. Genuine Assignment 3 screenshots and demo are pending; see [verification notes](docs/assignment-3-verification.md).

## Assignment 4 change summary

Eight typed campus products now appear in their matching categories through reusable ProductCard views. Each card shows an image, quantity, numeric price and an ADD button that names the product in a placeholder Alert. The category screen uses `ScrollView` and `map` for this milestone. Genuine Assignment 4 media is pending; see [verification notes](docs/assignment-4-verification.md).
