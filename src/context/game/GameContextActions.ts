import type { GameDifficulty, IGameCard } from '@/types';
import { GameActions, GameState } from './GameContextTypes';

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
export function createGameActions(state: GameState, dispatch: React.Dispatch<any>): GameActions {
  return {
    selectDifficulty: (difficulty: GameDifficulty | undefined) => {
      dispatch({ type: 'SELECT_DIFFICULTY', difficulty });
    },
    flipCard: (id: IGameCard['id']) => {
      if (state.status !== 'playing') {
        return;
      }
      const card = state.cards.find(c => c.id === id);
      if (!card || card.isFlipped || card.isMatched) {
        return;
      }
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
