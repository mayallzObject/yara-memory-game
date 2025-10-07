import { ThemeColors } from './types';

export type ThemeVariant = 'default' | 'ocean' | 'pride' | 'sunset';

export const Colors = {
  white: '#FFFFFF',
  black: '#000000',
  lightGray: '#F3F4F6',
  darkGray: '#374151',
  border: '#E5E7EB',
  transparent: 'transparent',
  success: '#10B981',
  error: '#EF4444',
} as const;

export const ThemePalettes = {
  default: {
    light: {
      primary: '#2E7D32',
      secondary: '#F1F8E9',
      accent: '#66BB6A',
      surface: '#FAFAFA',
      background: '#FFFFFF',
      outline: '#A5D6A7',
      shadow: 'rgba(46, 125, 50, 0.25)',
      pressOverlay: 'rgba(0, 0, 0, 0.08)',
    },
    dark: {
      primary: '#4CAF50',
      primaryVariant: '#388E3C',
      secondary: '#263238',
      accent: '#81C784',
      surface: '#1E1E1E',
      background: '#121212',
      outline: '#424242',
      shadow: 'rgba(255,255,255, 0.75)',
      pressOverlay: 'rgba(255, 255, 255, 0.08)',
    },
  },
  ocean: {
    light: {
      primary: '#0EA5E9',
      primaryVariant: '#0284C7',
      secondary: '#E0F2FE',
      accent: '#06B6D4',
      surface: '#F0F9FF',
      background: '#FFFFFF',
      outline: '#0369A1',
      shadow: 'rgba(14, 165, 233, 0.25)',
      pressOverlay: 'rgba(6, 182, 212, 0.08)',
    },
    dark: {
      primary: '#38BDF8',
      primaryVariant: '#0EA5E9',
      secondary: '#0F172A',
      accent: '#22D3EE',
      surface: '#1E293B',
      background: '#0F172A',
      outline: '#334155',
      shadow: 'rgba(56, 189, 248, 0.4)',
      pressOverlay: 'rgba(34, 211, 238, 0.12)',
    },
  },
  pride: {
    light: {
      primary: '#C2185B',
      primaryVariant: '#AD1457',
      secondary: '#FCE4EC',
      accent: '#7B1FA2',
      surface: '#FFF8F9',
      background: '#FFFFFF',
      outline: '#F8BBD9',
      shadow: 'rgba(194, 24, 91, 0.25)',
      pressOverlay: 'rgba(123, 31, 162, 0.08)',
    },
    dark: {
      primary: '#E91E63',
      primaryVariant: '#F06292',
      secondary: '#4A148C',
      accent: '#BA68C8',
      surface: '#1A1A1A',
      background: '#0D0D0D',
      outline: '#6A1B9A',
      shadow: 'rgba(233, 30, 99, 0.4)',
      pressOverlay: 'rgba(186, 104, 200, 0.12)',
    },
  },
  sunset: {
    light: {
      primary: '#EA580C',
      primaryVariant: '#DC2626',
      secondary: '#FEF3C7',
      accent: '#F59E0B',
      surface: '#FFFBEB',
      background: '#FFFFFF',
      outline: '#D97706',
      shadow: 'rgba(234, 88, 12, 0.25)',
      pressOverlay: 'rgba(245, 158, 11, 0.08)',
    },
    dark: {
      primary: '#FB923C',
      primaryVariant: '#EA580C',
      secondary: '#451A03',
      accent: '#FCD34D',
      surface: '#1F2937',
      background: '#111827',
      outline: '#92400E',
      shadow: 'rgba(251, 146, 60, 0.4)',
      pressOverlay: 'rgba(252, 211, 77, 0.12)',
    },
  },
} as const;

export const createTheme = (variant: ThemeVariant, isDark: boolean): ThemeColors => {
  const palette = ThemePalettes[variant][isDark ? 'dark' : 'light'];

  return {
    background: palette.background,
    surface: palette.surface,
    surfaceVariant: palette.surface,
    outline: palette.outline,
    shadow: palette.shadow,
    primary: palette.primary,
    secondary: palette.secondary,
    error: Colors.error,
    success: Colors.success,
    cardBack: palette.primary,
    cardFront: isDark ? palette.surface : Colors.white,
    cardBorder: palette.outline,
    gridBackground: palette.background,
    matchedCard: Colors.success,
    selectedCard: palette.primary,
    onPrimary: isDark ? palette.background : Colors.white,
    onSurfaceVariant: isDark ? Colors.lightGray : Colors.darkGray,
    buttonSecondaryBorder: palette.outline,
    buttonSecondaryText: isDark ? Colors.lightGray : Colors.darkGray,
    transparent: Colors.transparent,
    pressOverlay: palette.pressOverlay,
  };
};

export const LightTheme: ThemeColors = createTheme('default', false);
export const DarkTheme: ThemeColors = createTheme('default', true);

export const ThemeVariants = {
  default: {
    light: createTheme('default', false),
    dark: createTheme('default', true),
  },
  ocean: {
    light: createTheme('ocean', false),
    dark: createTheme('ocean', true),
  },
  pride: {
    light: createTheme('pride', false),
    dark: createTheme('pride', true),
  },
  sunset: {
    light: createTheme('sunset', false),
    dark: createTheme('sunset', true),
  },
} as const;
