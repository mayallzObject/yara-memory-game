// ...existing code...
// Ensure the CardTokens type is exported only once
// Find the existing type CardTokens and add 'export' to it
import type { ImageStyle, ViewStyle } from 'react-native';

import type { Theme } from '@/theme';
import { scale, verticalScale } from '@/theme';
import { getShadowStyle } from '@/theme/spacing/spacing';

export type CardTokens = {
  cardContainer: ViewStyle;
  cardBack: ViewStyle;
  cardBackContent: ViewStyle;
  cardFront: ViewStyle;
  cardImage: ImageStyle;
  cardBackImage: ImageStyle;
  largeCard: ViewStyle;
  mediumCard: ViewStyle;
  matchedCard: ViewStyle;
  touchableArea: ViewStyle;
};

export const createCardTokens = (theme: Theme): CardTokens => {
  const shadowStyle = getShadowStyle({
    color: theme.colors.shadow,
    elevation: 4,
    offset: { width: 3, height: 3 },
    opacity: 0.9,
    radius: 2,
  });

  return {
    cardContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardBack: {
      borderRadius: theme.borderRadius.sm,
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      backgroundColor: theme.colors.cardBack,
    },
    cardBackContent: {
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      width: '100%',
    },
    cardFront: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.sm,
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    },
    cardImage: {
      borderRadius: theme.borderRadius.sm,
      height: '100%',
      width: '100%',
    } as ImageStyle,
    cardBackImage: {
      borderRadius: theme.borderRadius.sm,
      height: verticalScale(55),
      width: scale(55),
    } as ImageStyle,
    largeCard: {
      height: verticalScale(80),
      width: scale(80),
    },
    mediumCard: {
      height: verticalScale(60),
      width: scale(60),
    },
    matchedCard: {
      ...shadowStyle,
    },
    touchableArea: {
      height: '100%',
      width: '100%',
    },
  };
};
