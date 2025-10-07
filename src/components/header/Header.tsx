import React from 'react';
import { Text, View } from 'react-native';

import { useThemedStyles } from '@/theme';

import { createHeaderTokens } from './Header.tokens';
import type { HeaderProps } from './Header.types';

/**
 * Header component for Yara Memory Game.
 *
 * Scalable, theme-driven header component.
 * Supports title, subtitle, and size variants. Uses theme tokens for typography and spacing.
 *
 * @param {object} props - Header props
 * @param {string} props.title - Main header text
 * @param {string} [props.subtitle] - Subheader text
 * @param {string} [props.size] - Header size ('sm', 'md', 'lg')
 * @param {boolean} [props.center] - Center text
 * @returns {JSX.Element} Header UI
 */

export const Header = ({ title, subtitle, size = 'md', center = true, ...props }: HeaderProps) => {
  const styles = useThemedStyles(createHeaderTokens);

  return (
    <View {...props}>
      {title && <Text style={styles.sizes[size].title}>{title}</Text>}
      {subtitle && <Text style={styles.sizes[size].subtitle}>{subtitle}</Text>}
    </View>
  );
};

Header.displayName = 'Header';
