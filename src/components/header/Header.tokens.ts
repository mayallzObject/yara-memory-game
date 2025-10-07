import { TextStyle, ViewStyle } from 'react-native';
import type { HeaderSize } from './Header.types';

import type { Theme } from '@/theme/types';
import { scale, scaleFont, verticalScale } from '@/theme';

const HEADER_SIZE_MAPPINGS = {
  sm: {
    titleFontSize: 20,
    subtitleFontSize: 14,
    paddingTop: 12,
    paddingBottom: 4,
    subtitleMarginTop: 2,
    subtitlePaddingHorizontal: 8,
  },
  md: {
    titleFontSize: 24,
    subtitleFontSize: 16,
    paddingTop: 20,
    paddingBottom: 8,
    subtitleMarginTop: 4,
    subtitlePaddingHorizontal: 12,
  },
  lg: {
    titleFontSize: 32,
    subtitleFontSize: 18,
    paddingTop: 28,
    paddingBottom: 12,
    subtitleMarginTop: 8,
    subtitlePaddingHorizontal: 16,
  },
} as const;

export const createHeaderTokens = (theme: Theme) => {
  const sizes: Record<HeaderSize, { container: ViewStyle; title: TextStyle; subtitle: TextStyle }> =
    {
      sm: {
        container: {
          paddingTop: verticalScale(HEADER_SIZE_MAPPINGS.sm.paddingTop),
          paddingBottom: verticalScale(HEADER_SIZE_MAPPINGS.sm.paddingBottom),
        },
        title: {
          fontSize: scaleFont(HEADER_SIZE_MAPPINGS.sm.titleFontSize),
          color: theme.colors.primary,
          fontWeight: '700',
          textAlign: 'center',
        },
        subtitle: {
          fontSize: scaleFont(HEADER_SIZE_MAPPINGS.sm.subtitleFontSize),
          color: theme.colors.onSurfaceVariant,
          marginTop: verticalScale(HEADER_SIZE_MAPPINGS.sm.subtitleMarginTop),
          paddingHorizontal: scale(HEADER_SIZE_MAPPINGS.sm.subtitlePaddingHorizontal),
          textAlign: 'center',
        },
      },
      md: {
        container: {
          paddingTop: verticalScale(HEADER_SIZE_MAPPINGS.md.paddingTop),
          paddingBottom: verticalScale(HEADER_SIZE_MAPPINGS.md.paddingBottom),
        },
        title: {
          fontSize: scaleFont(HEADER_SIZE_MAPPINGS.md.titleFontSize),
          color: theme.colors.primary,
          fontWeight: '700',
          textAlign: 'center',
        },
        subtitle: {
          fontSize: scaleFont(HEADER_SIZE_MAPPINGS.md.subtitleFontSize),
          color: theme.colors.onSurfaceVariant,
          marginTop: verticalScale(HEADER_SIZE_MAPPINGS.md.subtitleMarginTop),
          paddingHorizontal: scale(HEADER_SIZE_MAPPINGS.md.subtitlePaddingHorizontal),
          textAlign: 'center',
        },
      },
      lg: {
        container: {
          paddingTop: verticalScale(HEADER_SIZE_MAPPINGS.lg.paddingTop),
          paddingBottom: verticalScale(HEADER_SIZE_MAPPINGS.lg.paddingBottom),
        },
        title: {
          fontSize: scaleFont(HEADER_SIZE_MAPPINGS.lg.titleFontSize),
          color: theme.colors.primary,
          fontWeight: '700',
          textAlign: 'center',
        },
        subtitle: {
          fontSize: scaleFont(HEADER_SIZE_MAPPINGS.lg.subtitleFontSize),
          color: theme.colors.onSurfaceVariant,
          marginTop: verticalScale(HEADER_SIZE_MAPPINGS.lg.subtitleMarginTop),
          paddingHorizontal: scale(HEADER_SIZE_MAPPINGS.lg.subtitlePaddingHorizontal),
          textAlign: 'center',
        },
      },
    };

  return {
    sizes,
    mappings: HEADER_SIZE_MAPPINGS,
  };
};
