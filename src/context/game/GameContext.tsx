import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';

import { gameReducer, initialState } from './GameContextReducer';
import { createGameActions } from './GameContextActions';
import { GameActions, GameState } from './GameContextTypes';
import { flipBackAnimationDuration } from './constants';

export const GameStateContext = createContext<GameState | null>(null);

const GameActionsContext = createContext<GameActions | null>(null);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const actions = useMemo<GameActions>(() => createGameActions(state, dispatch), [state, dispatch]);

  useEffect(() => {
    if (state.pendingFlipBack) {
      const timeout = setTimeout(() => {
        dispatch({ type: 'FLIP_BACK' });
      }, flipBackAnimationDuration);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [state.pendingFlipBack]);

  return (
    <GameStateContext.Provider value={state}>
      <GameActionsContext.Provider value={actions}>{children}</GameActionsContext.Provider>
    </GameStateContext.Provider>
  );
};

export const useGameSelector = <T,>(selector: (state: GameState) => T): T => {
  const state = useContext(GameStateContext);
  if (!state) {
    throw new Error('useGameSelector must be used within GameProvider');
  }
  return useMemo(() => selector(state), [selector, state]);
};

export const useGameValue = <T,>(selector: (state: GameState) => T): T => {
  return useGameSelector(selector);
};

export const useGameActions = (): GameActions => {
  const actions = useContext(GameActionsContext);
  if (!actions) {
    throw new Error('useGameActions must be used within GameProvider');
  }
  return actions;
};
