import React, { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import { Platform } from 'react-native';

import type {
  GameSettings,
  SettingsContextType,
  SettingsProviderProps,
} from './SettingsContextTypes';
import settingsReducer, { DEFAULT_SETTINGS } from './SettingsContextReducer';

/**
 * React context for global app settings (animations, haptics, accessibility, performance mode).
 * Provides state and actions for updating settings throughout the app.
 * @see SettingsProvider
 */
const SettingsContext = createContext<SettingsContextType | null>(null);

/**
 * Context provider for global app settings. Wrap your app with this provider to enable settings management.
 *
 * @param {SettingsProviderProps} props - Provider props with children
 * @returns {JSX.Element} Provider component
 */
export const SettingsProvider = ({ children }: SettingsProviderProps) => {
  const [settings, dispatch] = useReducer(settingsReducer, DEFAULT_SETTINGS);

  const updateSetting = useCallback(
    <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => {
      if (value === undefined || value === null) {
        console.warn(`Invalid setting value for ${key}:`, value);
        return;
      }
      dispatch({ type: 'UPDATE_SETTING', key, value });
    },
    []
  );

  const toggleAnimations = useCallback(() => {
    dispatch({ type: 'TOGGLE_ANIMATIONS' });
  }, []);

  const toggleHaptics = useCallback(() => {
    dispatch({ type: 'TOGGLE_HAPTICS' });
  }, []);

  const setPerformanceMode = useCallback((mode: GameSettings['performanceMode']) => {
    dispatch({ type: 'SET_PERFORMANCE_MODE', payload: mode });
  }, []);

  const resetSettings = useCallback(() => {
    dispatch({ type: 'RESET_SETTINGS' });
  }, []);

  const applyAccessibilityPreset = useCallback((enabled: boolean) => {
    dispatch({ type: 'APPLY_ACCESSIBILITY_PRESET', payload: enabled });
  }, []);

  const getAnimationDuration = useCallback(
    (baseMs: number): number => {
      if (!settings.animationsEnabled) {
        return 0;
      }

      switch (settings.animationSpeed) {
        case 'fast':
          return Math.floor(baseMs * 0.7);
        case 'slow':
          return Math.floor(baseMs * 1.5);
        default:
          return baseMs;
      }
    },
    [settings.animationsEnabled, settings.animationSpeed]
  );

  const shouldAnimate = useMemo(() => settings.animationsEnabled, [settings.animationsEnabled]);

  const shouldVibrate = useMemo(
    () => settings.hapticsEnabled && Platform.OS === 'ios',
    [settings.hapticsEnabled]
  );

  const contextValue: SettingsContextType = useMemo(
    () => ({
      settings,
      updateSetting,
      resetSettings,
      toggleAnimations,
      toggleHaptics,
      setPerformanceMode,
      applyAccessibilityPreset,
      getAnimationDuration,
      shouldAnimate,
      shouldVibrate,
    }),
    [
      settings,
      updateSetting,
      resetSettings,
      toggleAnimations,
      toggleHaptics,
      setPerformanceMode,
      applyAccessibilityPreset,
      getAnimationDuration,
      shouldAnimate,
      shouldVibrate,
    ]
  );

  return <SettingsContext.Provider value={contextValue}>{children}</SettingsContext.Provider>;
};

/**
 * Custom hook to access the global settings context.
 * Throws if used outside a SettingsProvider.
 *
 * @returns {SettingsContextType} Settings context value
 */
export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }

  return context;
};

/**
 * Custom hook to access animation-related settings.
 * @returns {{ enabled: boolean; speed: string }} Animation settings
 */
export const useAnimationSettings = () => {
  const { settings } = useSettings();
  return {
    enabled: settings.animationsEnabled,
    speed: settings.animationSpeed,
  };
};

/**
 * Custom hook to access haptic feedback settings.
 * @returns {{ enabled: boolean; intensity: string }} Haptic settings
 */
export const useHapticSettings = () => {
  const { settings } = useSettings();
  return {
    enabled: settings.hapticsEnabled,
    intensity: settings.hapticIntensity,
  };
};

/**
 * Custom hook to access accessibility settings.
 * @returns {{ enabled: boolean }} Accessibility settings
 */
export const useAccessibilitySettings = () => {
  const { settings } = useSettings();
  return {
    enabled: settings.accessibilityEnabled,
  };
};
