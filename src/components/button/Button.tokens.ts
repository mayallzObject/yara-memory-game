import { Platform } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

import type { Theme } from '@/theme/types';
import { verticalScale } from '@/theme/typography/scaleFont';

import type { ButtonSize, ButtonVariant } from './Button.types';

const BUTTON_SIZE_MAPPINGS = {
  xs: {
    typography: 'labelExtraSmall' as const,
    spacing: 'xs' as const,
    minHeight: verticalScale(32),
  },
  sm: {
    typography: 'labelMedium' as const,
    spacing: 'sm' as const,
    minHeight: verticalScale(36),
  },
  md: {
    typography: 'labelMedium' as const,
    spacing: 'md' as const,
    minHeight: verticalScale(44),
  },
  lg: {
    typography: 'labelLarge' as const,
    spacing: 'lg' as const,
    minHeight: verticalScale(52),
  },
} as const;

const getButtonConstants = (theme: Theme) =>
  ({
    PRESSED_OPACITY: theme.opacity?.pressed ?? 0.85,
    FONT_WEIGHT: theme.typography?.labelMedium?.fontWeight ?? '600',
    BORDER_WIDTHS: {
      NONE: 0,
      THIN: 1,
      MEDIUM: 2,
    },
    SHADOW_OPACITY: {
      LIGHT: theme.shadows?.sm?.shadowOpacity ?? 0.1,
      MEDIUM: theme.shadows?.md?.shadowOpacity ?? 0.15,
      STRONG: theme.shadows?.lg?.shadowOpacity ?? 0.2,
    },
    STATE_OPACITY: {
      DISABLED: theme.disabledOpacity ?? 0.5,
      LOADING: theme.loadingOpacity ?? 0.8,
    },
  }) as const;

export const createButtonTokens = (theme: Theme) => {
  const constants = getButtonConstants(theme);
  const baseContainer: ViewStyle = {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderRadius: theme.borderRadius?.md ?? 8,
    borderColor: theme.colors.primary,
    borderWidth: 0,
  };

  const focusVisible: ViewStyle = {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.2,
  };

  const platformTextStyle = Platform.select({
    ios: {
      textAlignVertical: 'center' as const,
      lineHeight: undefined,
    },
    android: {
      textAlignVertical: 'center' as const,
      includeFontPadding: false,
    },
  });

  const baseText: TextStyle = {
    ...(theme.typography?.labelMedium ?? { fontSize: 16 }),
    textAlign: 'center',
    includeFontPadding: false,
    fontWeight: constants.FONT_WEIGHT,
    ...platformTextStyle,
  };

  const variants: Record<
    ButtonVariant,
    {
      container: ViewStyle;
      text: TextStyle;
      pressed: ViewStyle;
    }
  > = {
    primary: {
      container: {
        backgroundColor: theme.colors.primary,
        borderWidth: constants.BORDER_WIDTHS.NONE,
      },
      pressed: {
        backgroundColor: theme.colors.primary,
        opacity: constants.PRESSED_OPACITY,
      },
      text: {
        color: theme.colors.onPrimary,
        fontWeight: constants.FONT_WEIGHT,
        textAlign: 'center',
      },
    },

    secondary: {
      container: {
        backgroundColor: theme.colors.surface,
        borderWidth: constants.BORDER_WIDTHS.MEDIUM,
        borderColor: theme.colors.outline,
      },
      pressed: {
        backgroundColor: theme.colors.pressOverlay,
        borderColor: theme.colors.primary,
        borderWidth: constants.BORDER_WIDTHS.MEDIUM,
      },
      text: {
        color: theme.colors.onSurfaceVariant,
        fontWeight: constants.FONT_WEIGHT,
      },
    },

    tertiary: {
      container: {
        backgroundColor: 'transparent',
        borderWidth: constants.BORDER_WIDTHS.THIN,
        borderColor: 'transparent',
      },
      pressed: {
        backgroundColor: theme.colors.pressOverlay,
        borderColor: theme.colors.primary,
        borderWidth: constants.BORDER_WIDTHS.THIN,
        opacity: 1,
      },
      text: {
        color: theme.colors.primary,
        fontWeight: constants.FONT_WEIGHT,
        textAlign: 'center',
      },
    },
    danger: {
      container: {
        backgroundColor: theme.colors.error,
        borderWidth: constants.BORDER_WIDTHS.NONE,
      },
      pressed: {
        backgroundColor: theme.colors.error,
        opacity: constants.PRESSED_OPACITY,
      },
      text: {
        color: theme.colors.onPrimary,
        fontWeight: constants.FONT_WEIGHT,
        textAlign: 'center',
      },
    },
    outlined: {
      container: {
        backgroundColor: 'transparent',
        borderWidth: constants.BORDER_WIDTHS.MEDIUM,
        borderColor: theme.colors.primary,
        borderRadius: theme.borderRadius?.md ?? 8,
      },
      pressed: {
        backgroundColor: theme.colors.pressOverlay,
        borderColor: theme.colors.primary,
        borderWidth: constants.BORDER_WIDTHS.MEDIUM,
        opacity: 1,
      },
      text: {
        color: theme.colors.primary,
        fontWeight: constants.FONT_WEIGHT,
        textAlign: 'center',
      },
    },
  };

  const sizes: Record<ButtonSize, { container: ViewStyle; text: TextStyle }> = Object.entries(
    BUTTON_SIZE_MAPPINGS
  ).reduce(
    (acc, [sizeKey, sizeConfig]) => {
      const size = sizeKey as ButtonSize;
      return {
        ...acc,
        [size]: {
          container: {
            minHeight: sizeConfig.minHeight,
            paddingHorizontal: theme.spacing[sizeConfig.spacing],
            paddingVertical: theme.spacing[size === 'xs' ? 'xs' : size === 'lg' ? 'md' : 'sm'],
            ...(size === 'lg' && {
              alignItems: 'center',
              justifyContent: 'center',
            }),
          },
          text: {
            ...theme.typography[sizeConfig.typography],
            ...(size === 'lg' && {
              textAlign: 'center',
              fontWeight: constants.FONT_WEIGHT,
            }),
          },
        },
      };
    },
    {} as Record<ButtonSize, { container: ViewStyle; text: TextStyle }>
  );

  return {
    base: { container: baseContainer, text: baseText, focusVisible },
    variants,
    sizes,
    mappings: BUTTON_SIZE_MAPPINGS,
    constants,
    loader: {
      container: {
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        minHeight: 20,
        minWidth: 20,
      },
    },
    getContainerStyle(
      variant: ButtonVariant,
      size: ButtonSize,
      state: { fullWidth?: boolean; disabled?: boolean; loading?: boolean }
    ): ViewStyle {
      const style: ViewStyle = {
        ...baseContainer,
        ...variants[variant].container,
        ...sizes[size]?.container,
      };
      if (state.fullWidth) {
        style.width = '100%';
      }
      if (state.disabled) {
        style.opacity = constants.STATE_OPACITY.DISABLED;
      }
      if (state.loading) {
        style.opacity = constants.STATE_OPACITY.LOADING;
      }
      return style;
    },

    getTextStyle(variant: ButtonVariant, size: ButtonSize): TextStyle {
      return {
        ...baseText,
        ...variants[variant].text,
        ...sizes[size]?.text,
      };
    },
  };
};
