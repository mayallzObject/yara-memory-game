import React from 'react';
import { ThemeContextType } from '../types';
import { ThemeContext } from '../context';

/**
 * useTheme
 *
 * Custom React hook to access the current theme context.
 * Throws an error if used outside of a ThemeProvider.
 *
 * @returns {ThemeContextType} The current theme context value
 */
export const useTheme = (): ThemeContextType => {
  const context = React.useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};
