# Assignment 1 viva guide

## Core ideas in this app

- **Expo** provides the project tooling and runtime for this React Native app. **React Native** renders native mobile controls from React components. **TypeScript** checks types; **TSX** lets TypeScript files contain component markup.
- In `src/app/(tabs)/index.tsx`, `View` groups content and controls layout. Every visible string is inside `Text`, which React Native requires for text display.
- `SafeAreaView` from `react-native-safe-area-context` keeps the Home content below the notch and status bar. The Home safe area uses top and side edges; the existing tab navigator handles its bottom bar.
- `ScrollView` lets the entire Home content remain reachable on small phones. `flex: 1` makes the safe area fill the available screen.
- `TextInput` accepts typing. It is **uncontrolled** because no `value`, `onChangeText`, or `useState` manages its content. A controlled input would store and update the value in React state; that starts in Assignment 2.
- `StyleSheet.create` collects styles outside the component. The `brandRow` uses `flexDirection: 'row'` to place the label beside the CS monogram. `alignItems: 'center'` aligns them vertically, and `justifyContent: 'space-between'` separates them horizontally.
- `src/app/_layout.tsx` and `src/app/(tabs)/_layout.tsx` preserve Expo Router structure. `src/components` and `src/data` are reserved for later assignments. Category cards and filtering are deliberately absent in this static milestone.

## Likely questions

**Why use ScrollView?** The content can be taller than a small screen, so scrolling keeps it accessible.

**Why not use a category array?** Assignment 1 asks only for a category introduction. Typed data and reusable cards start in Assignment 2.

**Why is the location static?** This assignment needs campus location text, not GPS or permissions.

**What does the search input do now?** It accepts typed text; it does not search or filter yet.

**How does the app open on Home?** `src/app/(tabs)/index.tsx` maps to the initial `/` route.

## 30–60 second demo script

Open the app on the phone. Show the CampusStore header and tagline. Point out Scaler School of Technology and Bengaluru, Karnataka. Tap the search field and type `notebooks`. Scroll to "Shop by Category" and the student information panel. Say that this is Assignment 1's static foundation and that interactive categories arrive in later milestones.
