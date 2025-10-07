# 🧩 Context & State Management Guide

This guide explains how context and reducers are used for all game logic in the Yara Memory Game project. It follows best practices for scalable, maintainable state management in React Native.

---

## Principles
- All game logic lives in context and reducers.
- UI components only dispatch actions and read state via selectors.
- No game logic in UI components.
- Context is split by feature (game, settings, theme).

---

## Structure
```
src/context/
  game/
    GameContext.tsx
    GameContextReducer.ts
    GameContextSelectors.ts
    GameContextActions.ts
    GameContextTypes.ts
    index.ts
  settings/
    SettingsContext.tsx
    SettingsContextReducer.ts
    SettingsContextTypes.ts
    index.ts
```

---

## Game Context
- Provides game state, actions, and selectors.
- Uses reducer for all state transitions.
- Handles card flipping, match logic, moves, win condition, and reset.

**Usage:**
```tsx
import { useGameValue, useGameActions } from '@/context';
const cards = useGameValue(selectCards);
const { flipCard, reset } = useGameActions();
```

---

## Settings Context
- Manages app settings (animations, haptics, accessibility, theme).
- Uses reducer for settings updates.

**Usage:**
```tsx
import { useSettings } from '@/context';
const { settings, updateSetting } = useSettings();
```

---

## Best Practices
- Use selectors for reading state.
- Use actions for updating state.
- Keep context logic isolated from UI components.
- Document context APIs with JSDoc.

---

## Example
```tsx
// src/context/game/GameContext.tsx
export const useGameValue = <T,>(selector: (state: GameState) => T): T => {
  // ...
};
```
---

## How to Add a Selector, Action, and Reducer

1. **Selector:**
   - Create a function in `GameContextSelectors.ts` to extract specific state.
   - Example:
     ```ts
     export const selectCards = (state: GameState) => state.cards;
     ```

2. **Action:**
   - Define an action creator in `GameContextActions.ts`.
   - Example:
     ```ts
     export const flipCard = (id: string) => ({ type: 'FLIP_CARD', payload: id });
     ```

3. **Reducer:**
   - Handle the new action type in `GameContextReducer.ts`.
   - Example:
     ```ts
     case 'FLIP_CARD':
       // update state logic
     ```

4. **Usage in Components:**
   - Use hooks to read state and dispatch actions.
   - Example:
     ```tsx
     const cards = useGameValue(selectCards);
     const { flipCard } = useGameActions();
     ```
