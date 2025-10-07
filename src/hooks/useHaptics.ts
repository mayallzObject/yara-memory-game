import { Platform, Vibration } from 'react-native';
import { useCallback, useMemo } from 'react';
import { useHapticSettings } from '@/context';

/**
 * HapticType defines the available types of haptic feedback patterns.
 * - 'light', 'medium', 'heavy': Intensity-based feedback
 * - 'success', 'error', 'warning': Pattern-based feedback for game events
 * - 'selection': Subtle feedback for selection changes
 */
export type HapticType =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'success'
  | 'error'
  | 'warning'
  | 'selection';

const HAPTIC_PATTERNS = {
  light: 50,
  medium: 100,
  heavy: 200,
  success: [50, 50, 100] as const,
  error: [100, 50, 100, 50, 100] as const,
  warning: [100, 100, 100] as const,
  selection: 25,
} as const;

/**
 * Haptic feedback vibration patterns for each HapticType.
 * Durations are in milliseconds. Pattern arrays represent vibration-pause sequences.
 */

export const useHaptics = () => {
  const { enabled, intensity } = useHapticSettings();

  const intensityMultiplier = useMemo(() => {
    switch (intensity) {
      case 'light':
        return 0.7;
      case 'heavy':
        return 1.5;
      default:
        return 1.0;
    }
  }, [intensity]);

  /**
   * Multiplier for vibration duration based on user intensity setting.
   */
  const triggerHaptic = useCallback(
    (type: HapticType) => {
      if (!enabled) {
        return;
      }

      if (Platform.OS === 'ios' && 'impactAsync' in Vibration) {
      }

      const pattern = HAPTIC_PATTERNS[type];

      try {
        if (Array.isArray(pattern)) {
          const scaledPattern = pattern.map(duration => Math.floor(duration * intensityMultiplier));
          Vibration.vibrate(scaledPattern);
        } else {
          const scaledDuration = Math.floor((pattern as number) * intensityMultiplier);
          Vibration.vibrate(scaledDuration);
        }
      } catch (error) {
        console.warn('Haptic feedback not supported on this device:', error);
      }
    },
    [enabled, intensityMultiplier]
  );

  /**
   * Triggers a haptic feedback of the specified type, respecting user settings and platform support.
   * @param {HapticType} type - The type of haptic feedback to trigger.
   */
  const cardFlip = useCallback(() => triggerHaptic('light'), [triggerHaptic]);
  const cardMatch = useCallback(() => triggerHaptic('success'), [triggerHaptic]);
  const cardMismatch = useCallback(() => triggerHaptic('error'), [triggerHaptic]);
  const buttonPress = useCallback(() => triggerHaptic('selection'), [triggerHaptic]);
  const gameComplete = useCallback(() => {
    setTimeout(() => triggerHaptic('success'), 0);
    setTimeout(() => triggerHaptic('success'), 300);
    setTimeout(() => triggerHaptic('success'), 600);
  }, [triggerHaptic]);

  /**
   * Triggers haptic feedback for accessibility, or fallback vibration if disabled.
   * @param {HapticType} type - The type of haptic feedback.
   * @param {string} [fallbackMessage] - Optional fallback message for accessibility.
   */
  const accessibleHaptic = useCallback(
    (type: HapticType, fallbackMessage?: string) => {
      if (enabled) {
        triggerHaptic(type);
      } else if (fallbackMessage) {
        Vibration.vibrate(50);
      }
    },
    [enabled, triggerHaptic]
  );

  return {
    triggerHaptic,
    accessibleHaptic,
    cardFlip,
    cardMatch,
    cardMismatch,
    buttonPress,
    gameComplete,
    enabled,
    intensity,
    isSupported: Platform.OS === 'ios' || Platform.OS === 'android',
  };
};
