export {
  GameProvider,
  GameStateContext,
  useGameActions,
  useGameSelector,
  useGameValue,
} from './game/GameContext';
export { gameReducer, initialState } from './game/GameContextReducer';

export {
  SettingsProvider,
  useSettings,
  useAnimationSettings,
  useHapticSettings,
  useAccessibilitySettings,
} from './settings/SettingsContext';

export type { GameState, GameStatistics, GameActions } from './game/GameContextTypes';
