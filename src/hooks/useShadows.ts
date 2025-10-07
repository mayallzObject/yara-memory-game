import { useMemo } from 'react';
import { Platform } from 'react-native';

import { useTheme } from '@/theme/hooks/useTheme';
import { Shadows } from '@/theme/spacing/spacing';

type ShadowSize = keyof typeof Shadows;

/**
 * useShadows
 *
 * Custom React hook to generate cross-platform shadow styles based on theme, size, color, and pressed state.
 * Returns the correct shadow/elevation style for iOS and Android, using design tokens.
 *
 * @param {ShadowSize} size - The shadow size key (default: 'md')
 * @param {string} [color] - Optional override for shadow color (defaults to theme primary)
 * @param {boolean} [pressed] - If true, uses larger shadow/elevation for pressed state
 * @returns {object} Style object for use in style props
 */
export const useShadows = (size: ShadowSize = 'md', color?: string, pressed?: boolean) => {
  const { theme } = useTheme();

  return useMemo(() => {
    const shadowDef = theme.shadows[size] || theme.shadows.md;
    const shadowColor = color || theme.colors.primary;

    if (Platform.OS === 'ios') {
      return {
        ...shadowDef,
        shadowColor,
        shadowOpacity: pressed ? theme.shadows.lg.shadowOpacity : shadowDef.shadowOpacity,
      };
    } else {
      return {
        elevation: pressed ? theme.shadows.lg.elevation : shadowDef.elevation,
        shadowColor,
      };
    }
  }, [theme, size, color, pressed]);
};
