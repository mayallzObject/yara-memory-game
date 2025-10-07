import type { GameAction, GameState } from './GameContextTypes';
import { calculateEfficiency, createCards } from './GameContextUtils';

/**
 * initialState
 *
 * The default state for the game context, including cards, moves, matches, and statistics.
 * Used as the initial value for the game reducer and for resetting the game.
 * @type {GameState}
 */
export const initialState: GameState = {
  cards: [],
  flipped: [],
  matched: 0,
  moves: 0,
  difficulty: null,
  status: 'selecting',
  statistics: {
    totalMoves: 0,
    correctMatches: 0,
    efficiency: 0,
  },
  pendingFlipBack: false,
};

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
export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SELECT_DIFFICULTY': {
      if (!action.difficulty) {
        return {
          ...initialState,
        };
      }
      const newState = {
        ...initialState,
        difficulty: action.difficulty,
        cards: createCards(action.difficulty),
        status: 'playing' as const,
        statistics: {
          ...initialState.statistics,
        },
      };
      return newState;
    }

    case 'FLIP_CARD': {
      if (state.flipped.length >= 2) {
        return state;
      }

      const card = state.cards.find(c => c.id === action.id);
      if (!card || card.isFlipped || card.isMatched) {
        return state;
      }

      const newFlipped = [...state.flipped, action.id];
      const newCards = state.cards.map(card =>
        card.id === action.id ? { ...card, isFlipped: true } : card
      );

      if (newFlipped.length === 2) {
        const [id1, id2] = newFlipped;
        const card1 = newCards.find(c => c.id === id1);
        const card2 = newCards.find(c => c.id === id2);

        if (card1 && card2 && card1.pairId === card2.pairId) {
          const matchedCards = newCards.map(card =>
            card.id === id1 || card.id === id2
              ? { ...card, isMatched: true, isFlipped: true }
              : card
          );
          const newMatched = state.matched + 1;
          const totalPairs = state.difficulty?.uniqueImages ?? 0;
          const isGameWon = newMatched === totalPairs;
          const newMoves = state.moves + 1;
          const newStatistics = {
            ...state.statistics,
            totalMoves: newMoves,
            correctMatches: state.statistics.correctMatches + 1,
            efficiency: calculateEfficiency(state.statistics.correctMatches + 1, newMoves),
          };
          return {
            ...state,
            cards: matchedCards,
            flipped: [],
            matched: newMatched,
            moves: newMoves,
            status: isGameWon ? 'won' : 'playing',
            statistics: newStatistics,
            pendingFlipBack: false,
          };
        } else {
          const newMoves = state.moves + 1;
          const newStatistics = {
            ...state.statistics,
            totalMoves: newMoves,
            efficiency: calculateEfficiency(state.statistics.correctMatches, newMoves),
          };
          return {
            ...state,
            cards: newCards,
            flipped: newFlipped,
            moves: newMoves,
            statistics: newStatistics,
            pendingFlipBack: true,
          };
        }
      }

      return {
        ...state,
        cards: newCards,
        flipped: newFlipped,
      };
    }

    case 'FLIP_BACK': {
      return {
        ...state,
        cards: state.cards.map(card =>
          state.flipped.includes(card.id) ? { ...card, isFlipped: false } : card
        ),
        flipped: [],
        pendingFlipBack: false,
      };
    }

    case 'RESET': {
      const resetState = {
        ...initialState,
        difficulty: state.difficulty,
      };

      if (state.difficulty) {
        return {
          ...resetState,
          cards: createCards(state.difficulty),
          status: 'playing',
          statistics: { ...initialState.statistics },
        };
      }

      return resetState;
    }

    default:
      return state;
  }
}
