import type { GameState } from './GameContextTypes';
import { calculateEfficiency } from './GameContextUtils';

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
export const selectGameStats = (state: GameState) => ({
  moves: state.moves,
  matched: state.matched,
  efficiency: calculateEfficiency(state.matched, state.moves),
});

/**
 * Selects whether a wrong pair is waiting to be flipped back.
 * @param state Game state
 * @returns True while the board is locked
 */
export const selectIsLocked = (state: GameState) => state.pendingFlipBack;
