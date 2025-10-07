import { Animated } from 'react-native';
import type { ViewStyle } from 'react-native';

import { CARD_LABELS } from './constants';

export const getAnimatedContainerStyle = (
  tokens: (false | ViewStyle)[],
  scaleValue: Animated.Value,
  isMatched: boolean
): Animated.WithAnimatedObject<ViewStyle>[] => {
  return [
    ...tokens.filter((token): token is ViewStyle => !!token),
    {
      transform: [{ scale: scaleValue }],
      opacity: isMatched ? 0.5 : 1,
    },
  ];
};

export const getAnimatedFrontStyle = (
  style: ViewStyle,
  frontAnimatedValue: Animated.AnimatedInterpolation<string>
): Animated.WithAnimatedObject<ViewStyle> => {
  return {
    ...style,
    transform: [
      {
        rotateY: frontAnimatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['-180deg', '0deg'],
        }),
      },
    ],
  };
};

export function getAnimatedBackStyle(
  style: ViewStyle,
  backAnimatedValue: Animated.AnimatedInterpolation<string>,
  disabled: boolean
): Animated.WithAnimatedObject<ViewStyle> {
  return {
    ...style,
    opacity: disabled ? Animated.multiply(backAnimatedValue, 0.75) : backAnimatedValue,
    transform: [
      {
        rotateY: backAnimatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['180deg', '0deg'],
        }),
      },
    ],
  };
}

export const getCardAccessibilityLabel = (isMatched: boolean, isFlipped: boolean) => {
  if (isMatched) {
    return CARD_LABELS.matched;
  }
  if (isFlipped) {
    return CARD_LABELS.showing;
  }
  return CARD_LABELS.hidden;
};
