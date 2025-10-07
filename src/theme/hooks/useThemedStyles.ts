import { useMemo } from 'react';
import { useTheme } from './useTheme';
import type { Theme } from '../types';

/**
 * useThemedStyles
 *
 * Custom React hook to generate memoized styles based on the current theme.
 * Accepts a style factory function and returns the computed styles, updating automatically when the theme changes.
 *
 * @template T - The type of the returned style object
 * @param {(theme: Theme) => T} styleFactory - Function that receives the theme and returns a style object
 * @returns {T} The themed style object
 */
export const useThemedStyles = <T extends Record<string, any>>(
  styleFactory: (theme: Theme) => T
): T => {
  const { theme } = useTheme();

  return useMemo(() => styleFactory(theme), [theme, styleFactory]);
};
