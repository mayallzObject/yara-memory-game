import { Platform, ViewStyle } from 'react-native';

import { scale, verticalScale } from '../typography/scaleFont';

export const Spacing = {
  xs: scale(4),
  sm: scale(8),
  md: scale(16),
  lg: scale(24),
  xl: scale(32),
} as const;

export const BorderRadius = {
  sm: scale(4),
  md: scale(8),
  lg: scale(12),
  xl: scale(16),
  full: scale(9999),
} as const;

export const Shadows = {
  none: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    color: 'transparent',
  },
  sm: {
    shadowOffset: { width: 0, height: verticalScale(1) },
    shadowOpacity: 0.05,
    shadowRadius: scale(2),
    elevation: scale(2),
    color: undefined,
  },
  md: {
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: scale(4),
    elevation: scale(4),
  },
  lg: {
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.15,
    shadowRadius: scale(8),
    elevation: scale(8),
  },
  xl: {
    shadowOffset: { width: 0, height: verticalScale(6) },
    shadowOpacity: 0.4,
    shadowRadius: scale(12),
    elevation: scale(12),
  },
} as const;

export const ZIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
} as const;

export const getShadowStyle = ({
  color = '#000',
  elevation = 4,
  offset = { width: 0, height: elevation },
  opacity = 0.2,
  radius = elevation,
}: {
  color?: string | undefined;
  elevation?: number;
  offset?: { width: number; height: number };
  opacity?: number;
  radius?: number;
}): ViewStyle =>
  Platform.select({
    ios: {
      shadowColor: color,
      shadowOffset: offset,
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
    android: {
      elevation,
      shadowColor: color,
    },
  }) as ViewStyle;
