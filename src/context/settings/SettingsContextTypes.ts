import type { ReactNode } from 'react';

/**
 * GameSettings
 *
 * Interface for all configurable app settings managed by the settings context.
 * Controls animations, haptics, accessibility, and performance mode.
 */
export interface GameSettings {
  /** Whether UI animations are enabled */
  animationsEnabled: boolean;
  /** Animation speed: 'slow', 'normal', or 'fast' */
  animationSpeed: 'slow' | 'normal' | 'fast';
  /** Whether haptic feedback is enabled */
  hapticsEnabled: boolean;
  /** Haptic feedback intensity */
  hapticIntensity: 'light' | 'medium' | 'heavy';
  /** Whether accessibility features are enabled */
  accessibilityEnabled: boolean;
  /** Performance mode: 'quality', 'balanced', or 'performance' */
  performanceMode: 'quality' | 'balanced' | 'performance';
}

/**
 * SettingsAction
 *
 * Union type for all possible actions that can update the settings state.
 */
export type SettingsAction =
  | { type: 'UPDATE_SETTING'; key: keyof GameSettings; value: any }
  | { type: 'RESET_SETTINGS' }
  | { type: 'TOGGLE_ANIMATIONS' }
  | { type: 'TOGGLE_HAPTICS' }
  | { type: 'SET_PERFORMANCE_MODE'; payload: GameSettings['performanceMode'] }
  | { type: 'APPLY_ACCESSIBILITY_PRESET'; payload: boolean };

/**
 * SettingsContextType
 *
 * Interface for the value provided by the SettingsContext.
 * Exposes the current settings and all actions for updating them.
 */
export interface SettingsContextType {
  /** Current app settings */
  settings: GameSettings;
  /** Update a specific setting by key */
  updateSetting: <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => void;
  /** Reset all settings to their default values */
  resetSettings: () => void;
  /** Toggle animations on/off */
  toggleAnimations: () => void;
  /** Toggle haptic feedback on/off */
  toggleHaptics: () => void;
  /** Set the performance mode */
  setPerformanceMode: (mode: GameSettings['performanceMode']) => void;
  /** Apply accessibility preset (enables/disables accessibility features) */
  applyAccessibilityPreset: (enabled: boolean) => void;
  /** Get the animation duration based on current settings and speed */
  getAnimationDuration: (baseMs: number) => number;
  /** Whether animations are enabled */
  shouldAnimate: boolean;
  /** Whether haptics are enabled and supported on this platform */
  shouldVibrate: boolean;
}

/**
 * SettingsProviderProps
 *
 * Props for the SettingsProvider component.
 */
export interface SettingsProviderProps {
  /** React children to be rendered within the provider */
  children: ReactNode;
}
