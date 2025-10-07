import { GameDifficulty, IGameCard } from '@/types';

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

/**
 * GameStatistics
 *
 * Interface for tracking game statistics (moves, matches, efficiency).
 */
export interface GameStatistics {
  /** Total number of moves made */
  totalMoves: number;
  /** Number of correct matches made */
  correctMatches: number;
  /** Player's match efficiency (0-100) */
  efficiency: number;
}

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
