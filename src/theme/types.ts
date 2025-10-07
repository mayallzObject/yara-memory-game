import type { ReactNode } from 'react';

import type { ThemeVariant } from './colors/colors';
import { Typography } from './typography';
import { BorderRadius, Shadows, Spacing, ZIndex } from './spacing/spacing';
import type { ThemeColors } from './colors/types';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ThemePreference = ThemeMode;

export interface ThemeSettings {
  variant: ThemeVariant;
  mode: ThemeMode;
}

export interface Theme {
  colors: ThemeColors;
  typography: typeof Typography;
  spacing: typeof Spacing;
  borderRadius: typeof BorderRadius;
  shadows: typeof Shadows;
  zIndex: typeof ZIndex;
  isDark: boolean;
  variant: ThemeVariant;
  opacity?: {
    pressed?: number;
  };
  disabledOpacity?: number;
  loadingOpacity?: number;
}

export interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  variant: ThemeVariant;
  toggleTheme: () => void;
  setTheme: (theme: ThemePreference) => void;
  setVariant: (variant: ThemeVariant) => void;
  setThemeSettings: (settings: ThemeSettings) => void;
  themePreference: ThemePreference;
}

export interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: ThemePreference;
  initialVariant?: ThemeVariant;
}

export type { ThemeVariant };
