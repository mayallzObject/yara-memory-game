import { GameSettings, SettingsAction } from './SettingsContextTypes';

export const DEFAULT_SETTINGS: GameSettings = {
  animationsEnabled: true,
  animationSpeed: 'normal',
  hapticsEnabled: true,
  accessibilityEnabled: false,
  hapticIntensity: 'medium',
  performanceMode: 'balanced',
};

const settingsReducer = (state: GameSettings, action: SettingsAction): GameSettings => {
  switch (action.type) {
    case 'UPDATE_SETTING':
      return { ...state, [action.key]: action.value };

    case 'RESET_SETTINGS':
      return { ...DEFAULT_SETTINGS };

    case 'TOGGLE_ANIMATIONS':
      const newAnimationState = !state.animationsEnabled;
      return {
        ...state,
        animationsEnabled: newAnimationState,
        hapticsEnabled: newAnimationState ? state.hapticsEnabled : false,
      };

    case 'TOGGLE_HAPTICS':
      return { ...state, hapticsEnabled: !state.hapticsEnabled };

    case 'SET_PERFORMANCE_MODE':
      switch (action.payload) {
        case 'performance':
          return {
            ...state,
            performanceMode: action.payload,
            animationsEnabled: false,
            hapticsEnabled: false,
            animationSpeed: 'fast',
          };
        case 'quality':
          return {
            ...state,
            performanceMode: action.payload,
            animationsEnabled: true,
            hapticsEnabled: true,
            animationSpeed: 'slow',
          };
        default:
          return {
            ...state,
            performanceMode: action.payload,
            animationsEnabled: true,
            animationSpeed: 'normal',
          };
      }

    case 'APPLY_ACCESSIBILITY_PRESET':
      return {
        ...state,
        accessibilityEnabled: action.payload,
        animationsEnabled: action.payload ? false : state.animationsEnabled,
        animationSpeed: action.payload ? 'slow' : state.animationSpeed,
      };

    default:
      return state;
  }
};

export default settingsReducer;
