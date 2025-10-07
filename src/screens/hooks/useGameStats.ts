import { useGameValue } from '@/context';
import {
  selectGameDifficulty,
  selectMatched,
  selectMoves,
} from '@/context/game/GameContextSelectors';

/**
 * useGameStats
 *
 * Custom React hook to access current game statistics from context selectors.
 * Returns the number of moves, matched pairs, and selected difficulty.
 *
 * @returns {object} API:
 *   - match: number — Number of matched pairs
 *   - moves: number — Number of moves made
 *   - difficulty: string — Current game difficulty
 */
export const useGameStats = () => {
  const moves = useGameValue(selectMoves);
  const match = useGameValue(selectMatched);
  const difficulty = useGameValue(selectGameDifficulty);

  return { match, moves, difficulty };
};
