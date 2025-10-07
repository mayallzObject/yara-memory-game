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
    GameContextUtils.ts
    index.ts
  settings/
    SettingsContext.tsx
    SettingsContextReducer.ts
    SettingsContextTypes.ts
    index.ts
```

---

## Game Context (Detailed)

The game context manages all state and logic for the memory game, including cards, moves, matches, difficulty, and win condition. It is implemented using a reducer pattern and exposes a strongly-typed API for actions and selectors.

### State & Types

```ts
/**
 * GameState
 *
 * Interface for the full game state managed by the game context.
 */
export interface GameState {
  /** Array of all cards in the game */
  cards: IGameCard[];
  /** IDs of currently flipped cards */
  flipped: string[];
  /** Number of matched pairs */
  matched: number;
  /** Number of moves made */
  moves: number;
  /** Current game difficulty or null */
  difficulty: GameDifficulty | null;
  /** Current game status */
  status: 'selecting' | 'playing' | 'won';
  /** Game statistics */
  statistics: GameStatistics;
  /** Whether a flip-back animation is pending */
  pendingFlipBack: boolean;
}
```

```ts
/**
 * GameActions
 *
 * Interface for all actions that can be performed on the game state.
 */
export interface GameActions {
  /** Select the game difficulty and start a new game */
  selectDifficulty: (difficulty: GameDifficulty | undefined) => void;
  /** Flip a card by its ID */
  flipCard: (id: string) => void;
  /** Reset the game to its initial state */
  reset: () => void;
}
```

```ts
/**
 * GameAction
 *
 * Union type for all possible actions that can update the game state.
 */
export type GameAction =
  | { type: 'SELECT_DIFFICULTY'; difficulty: GameDifficulty | undefined }
  | { type: 'FLIP_CARD'; id: string; timestamp?: number }
  | { type: 'CHECK_MATCH'; timestamp?: number }
  | { type: 'FLIP_BACK' }
  | { type: 'RESET' };
```

### Initial State & Reducer

```ts
/**
 * initialState
 *
 * The default state for the game context, including cards, moves, matches, and statistics.
 * Used as the initial value for the game reducer and for resetting the game.
 * @type {GameState}
 */
export const initialState: GameState = { ... };

/**
 * gameReducer
 *
 * Reducer function for managing game state. Handles all actions for selecting difficulty,
 * flipping cards, checking matches, flipping back, and resetting the game.
 *
 * @param {GameState} state - Current game state
 * @param {GameAction} action - Action to perform on the game state
 * @returns {GameState} Updated game state
 */
export function gameReducer(state: GameState, action: GameAction): GameState { ... }
```

### Selectors

Selectors are pure functions that extract specific pieces of state for use in components.

```ts
/**
 * Selects the number of moves made in the current game.
 * @param state Game state
 * @returns Number of moves
 */
export const selectMoves = (state: GameState) => state.moves;

/**
 * Selects the number of matched pairs in the current game.
 * @param state Game state
 * @returns Number of matched pairs
 */
export const selectMatched = (state: GameState) => state.matched;

/**
 * Selects the array of cards in the current game.
 * @param state Game state
 * @returns Array of cards
 */
export const selectCards = (state: GameState) => state.cards;

/**
 * Selects the current game status ('selecting', 'playing', or 'won').
 * @param state Game state
 * @returns Game status
 */
export const selectStatus = (state: GameState) => state.status;

/**
 * Selects the current game difficulty.
 * @param state Game state
 * @returns Game difficulty or null
 */
export const selectGameDifficulty = (state: GameState) => state.difficulty;

/**
 * Returns true if the game is complete (won).
 * @param state Game state
 * @returns True if game is won
 */
export const selectIsComplete = (state: GameState) => state.status === 'won';

/**
 * Selects a summary of game statistics (moves, matched, efficiency).
 * @param state Game state
 * @returns Object with moves, matched, and efficiency
 */
export const selectGameStats = (state: GameState) => ({ ... });
```

### Actions

Actions are functions that encapsulate business logic and dispatch reducer actions.

```ts
/**
 * createGameActions
 *
 * Factory function to create all game actions (selectDifficulty, flipCard, reset) with access to current state and dispatch.
 * Ensures business logic is enforced before dispatching actions.
 *
 * @param state Current game state
 * @param dispatch React dispatch function for game actions
 * @returns GameActions object
 */
export function createGameActions(state: GameState, dispatch: React.Dispatch<any>): GameActions { ... }
```

### Utilities

```ts
/**
 * Creates a shuffled array of game cards for the selected difficulty.
 * Each image is duplicated to form pairs, and each card gets a unique, stable ID.
 *
 * @param {GameDifficulty} difficulty - The selected game difficulty.
 * @returns {IGameCard[]} Shuffled array of game cards.
 */
export function createCards(difficulty: GameDifficulty): IGameCard[] { ... }

/**
 * Shuffles an array using the Fisher-Yates algorithm.
 * Returns a new shuffled array, leaving the original untouched.
 *
 * @template T
 * @param {T[]} array - The array to shuffle.
 * @returns {T[]} A new shuffled array.
 */
export function shuffleEnhanced<T>(array: T[]): T[] { ... }

/**
 * Calculates the player's match efficiency as a percentage.
 * Efficiency is the ratio of perfect flips (correct matches) to total flips.
 * Returns a value between 0 and 100.
 *
 * @param correctMatches - Number of correct matches made.
 * @param totalMoves - Total moves taken.
 * @returns Efficiency percentage (0-100).
 */
export function calculateEfficiency(correctMatches: number, totalMoves: number): number { ... }
```

---

## Usage Example

```tsx
import { useGameValue, useGameActions } from '@/context';
const cards = useGameValue(selectCards);
const { flipCard, reset } = useGameActions();
```

---

## Best Practices
- Use selectors for reading state.
- Use actions for updating state.
- Keep context logic isolated from UI components.
- Document context APIs with JSDoc.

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
