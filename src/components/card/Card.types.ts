import type { Animated, ImageSourcePropType, ViewStyle } from 'react-native';

import { IGameCard } from '@/types';

export interface CardHandle {
  animateMatch: () => void;
  animateMismatch: () => void;
}

export interface CardProps {
  card: IGameCard;
  onPress: () => void;
  disabled?: boolean;
  size?: 'medium' | 'large';
  testID?: string;
  backImage?: ImageSourcePropType;
}

export type DynamicContainerType = ViewStyle | Animated.WithAnimatedObject<ViewStyle>;
