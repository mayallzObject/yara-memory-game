import type { GameDifficulty, IGameCard } from '@/types';
import type { GameAction, GameActions } from './GameContextTypes';

/**
 * createGameActions
 *
 * Factory function to create all game actions (selectDifficulty, flipCard, reset).
 * Depends only on dispatch, so the actions keep the same identity for the whole game.
 * The rules (e.g. ignoring flipped or matched cards) live in the reducer.
 *
 * @param dispatch React dispatch function for game actions
 * @returns GameActions object
 */
export function createGameActions(dispatch: React.Dispatch<GameAction>): GameActions {
  return {
    selectDifficulty: (difficulty: GameDifficulty | undefined) => {
      dispatch({ type: 'SELECT_DIFFICULTY', difficulty });
    },
    flipCard: (id: IGameCard['id']) => {
      dispatch({
        type: 'FLIP_CARD',
        id,
        timestamp: Date.now(),
      });
    },
    reset: () => {
      dispatch({ type: 'RESET' });
    },
  };
}
