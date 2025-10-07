import React, { useMemo } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { useTheme } from '@/theme';

import { createButtonTokens } from './Button.tokens';

export const ButtonLoader = ({ size = 20 }: { size?: number }) => {
  const { theme } = useTheme();

  const tokens = createButtonTokens(theme);
  const loaderStyle = useMemo(
    () => ({
      ...tokens.loader.container,
      minHeight: size,
      minWidth: size,
    }),
    [tokens, size]
  );

  return (
    <View
      style={loaderStyle}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
    >
      <ActivityIndicator color={theme.colors.primary} size={size} />
    </View>
  );
};

ButtonLoader.displayName = 'ButtonLoader';
