import React, { useCallback, useState } from 'react';
import { useColorScheme } from 'react-native';

import type {
  Theme,
  ThemeContextType,
  ThemePreference,
  ThemeProviderProps,
  ThemeSettings,
  ThemeVariant,
} from './types';
import { createCompleteTheme } from './themes';
import { ThemeContext } from './context';

export const ThemeProvider = ({
  children,
  initialTheme = 'system',
  initialVariant = 'default',
}: ThemeProviderProps) => {
  const systemColorScheme = useColorScheme();
  const [themePreference, setThemePreference] = useState<ThemePreference>(initialTheme);
  const [themeVariant, setThemeVariant] = useState<ThemeVariant>(initialVariant);

  const getCurrentTheme = useCallback((): Theme => {
    const isDarkMode =
      themePreference === 'system' ? systemColorScheme === 'dark' : themePreference === 'dark';

    return createCompleteTheme(themeVariant, isDarkMode);
  }, [themePreference, themeVariant, systemColorScheme]);

  const currentTheme = getCurrentTheme();
  const isDark = currentTheme.isDark;

  const toggleTheme = useCallback(() => {
    setThemePreference((prev: ThemePreference) => {
      if (prev === 'system') {
        return systemColorScheme === 'dark' ? 'light' : 'dark';
      }
      return prev === 'light' ? 'dark' : 'light';
    });
  }, [systemColorScheme]);

  const setTheme = useCallback((theme: 'light' | 'dark' | 'system') => {
    setThemePreference(theme);
  }, []);

  const setVariant = useCallback((variant: ThemeVariant) => {
    setThemeVariant(variant);
  }, []);

  const setThemeSettings = useCallback((settings: ThemeSettings) => {
    setThemePreference(settings.mode);
    setThemeVariant(settings.variant);
  }, []);

  const contextValue: ThemeContextType = {
    theme: currentTheme,
    isDark,
    variant: themeVariant,
    toggleTheme,
    setTheme,
    setVariant,
    setThemeSettings,
    themePreference,
  };

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};
