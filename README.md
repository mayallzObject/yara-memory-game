# Memory Game

A card-matching game for iOS and Android, built with React Native, Expo and TypeScript.

![Difficulty screen and a game in progress](./docs/screens.png)

> A personal project from October 2025. The Yara name and product images belong to Yara and are used for demonstration only.

## What it does

- Three difficulties: 2×4, 3×4 and 4×4 cards
- Two cards at a time. A wrong pair flips back after 2 seconds, and taps are locked until it does
- Move counter, matched pairs, reset and a win screen
- Themes and an option to turn animations off
- Labels for screen readers on cards and buttons

## How it's built

- **State:** Context with a reducer, split into actions, selectors and types, so the game rules stay out of the UI
- **Rendering:** state and actions live in separate contexts. The actions depend only on `dispatch`, so cards get a stable handler and flipping one card renders one card, not the whole board
- **Animation:** one `useAnimation` hook on React Native's `Animated` API, using the native driver by default and respecting the animation setting
- **Input:** the reducer locks the board while a wrong pair is showing, so fast taps can't break a turn
- **Styling:** design tokens per component, with colours, spacing and type coming from the theme

## Run it

```bash
git clone https://github.com/mayallzObject/yara-memory-game.git
cd yara-memory-game
npm install
npm start
```

Press `i` for iOS or `a` for Android, or scan the QR code with Expo Go.

`npm test` runs the tests for the game rules. `npm run validate` checks types, lint, formatting and tests.

## What I'd do next

- Component tests for a full game
- Move the flip animation to Reanimated
- Save best scores on the device

## More

[Hooks](./HOOKS.md) · [State](./CONTEXT.md) · [Theme](./THEME.md) · [Components](./COMPONENTS.md)
