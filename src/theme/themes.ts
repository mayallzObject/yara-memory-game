import { type ThemeVariant, ThemeVariants } from './colors/colors';
import { Typography } from './typography';
import { BorderRadius, Shadows, Spacing, ZIndex } from './spacing/spacing';
import type { Theme } from './types';

export const createCompleteTheme = (variant: ThemeVariant, isDark: boolean): Theme => ({
  colors: ThemeVariants[variant][isDark ? 'dark' : 'light'],
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
  zIndex: ZIndex,
  isDark,
  variant,
  opacity: { pressed: 0.7 },
  disabledOpacity: 0.7,
  loadingOpacity: 0.6,
});

export const lightTheme: Theme = createCompleteTheme('default', false);
export const darkTheme: Theme = createCompleteTheme('default', true);

export const defaultTheme = lightTheme;
