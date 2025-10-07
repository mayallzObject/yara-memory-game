import { Dimensions, TextStyle, ViewStyle } from 'react-native';

import { scale, verticalScale } from '@/theme';
import type { Theme } from '@/theme/types';
import { getShadowStyle } from '@/theme/spacing/spacing';

interface SettingsModalTokens {
  modal: {
    variantButton: TextStyle;
    backdrop: ViewStyle;
    modalContainer: ViewStyle;
    sectionDivider: ViewStyle;
    header: ViewStyle;
    title: TextStyle;
    closeButton: ViewStyle;
    closeButtonText: TextStyle;
    settingsList: ViewStyle;
    settingItem: ViewStyle;
    settingInfo: ViewStyle;
    settingLabel: TextStyle;
    settingDescription: TextStyle;
    themeVariantSection: ViewStyle;
    variantButtonsContainer: ViewStyle;
    variantRow: ViewStyle;
    variantButtonWrapper: ViewStyle;
    resetButton: ViewStyle;
    resetButtonText: TextStyle;
    footerText: TextStyle;
  };
}

export const createSettingsModalTokens = (theme: Theme): SettingsModalTokens => {
  const shadowStyle = getShadowStyle({
    color: theme.colors.shadow,
    offset: { width: 0, height: 8 },
    opacity: 0.25,
    radius: 16,
    elevation: 16,
  });

  return {
    modal: {
      variantButton: {
        minWidth: 80,
        marginBottom: theme.spacing.xs,
        alignSelf: 'center',
        fontSize: 15,
      },
      backdrop: {
        alignItems: 'center',
        backgroundColor: theme.colors.cardBorder,
        flex: 1,
        justifyContent: 'center',
        padding: theme.spacing.lg,
      },
      modalContainer: {
        ...shadowStyle,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        maxHeight: verticalScale(680),
        maxWidth: scale(340),
        width: scale(368),
        paddingBottom: theme.spacing.md,
        paddingHorizontal: theme.spacing.lg,
        alignSelf: 'center',
      },
      sectionDivider: {
        height: 1,
        backgroundColor: theme.colors.outline,
        marginVertical: theme.spacing.md,
        opacity: 0.15,
        borderRadius: theme.borderRadius.sm,
      },
      header: {
        alignItems: 'center',
        borderBottomColor: theme.colors.outline,
        borderBottomWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.lg,
        paddingBottom: theme.spacing.sm,
      },
      title: {
        ...theme.typography.bodyLarge,
        fontSize: 22,
        color: theme.colors.primary,
        fontWeight: '700',
        letterSpacing: 0.5,
      },
      closeButton: {
        backgroundColor: theme.colors.surfaceVariant,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginLeft: theme.spacing.sm,
      },
      closeButtonText: {
        ...theme.typography.labelLarge,
        color: theme.colors.onSurfaceVariant,
        fontWeight: 'bold',
        fontSize: 20,
      },
      settingsList: {
        gap: theme.spacing.xs,
        marginBottom: theme.spacing.md,
      },
      settingItem: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.borderRadius.sm,
        marginBottom: theme.spacing.xs,
      },
      settingInfo: {
        flex: 1,
        marginRight: theme.spacing.md,
      },
      settingLabel: {
        ...theme.typography.bodyMedium,
        fontSize: 17,
        color: theme.colors.primary,
        fontWeight: '600',
        marginBottom: theme.spacing.xs,
      },
      settingDescription: {
        ...theme.typography.bodySmall,
        fontSize: 15,
        color: theme.colors.onSurfaceVariant,
        lineHeight: 16,
        opacity: 0.8,
      },
      themeVariantSection: {
        marginVertical: theme.spacing.md,
      },
      variantButtonsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: theme.spacing.sm,
        marginTop: theme.spacing.sm,
        marginBottom: theme.spacing.sm,
      },
      variantRow: {
        paddingHorizontal: theme.spacing.lg,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 2,
        width: Dimensions.get('window').width * 0.92,
        justifyContent: 'center',
      },
      variantButtonWrapper: {
        flex: 1,
        marginHorizontal: theme.spacing.xs,
      },
      resetButton: {
        alignItems: 'center',
        backgroundColor: theme.colors.secondary,
        borderRadius: theme.borderRadius.lg,
        marginTop: theme.spacing.xl,
        padding: theme.spacing.lg,
      },
      resetButtonText: {
        ...theme.typography.labelMedium,
        fontSize: 17,
        color: theme.colors.onPrimary,
        fontWeight: '700',
        letterSpacing: 0.5,
      },
      footerText: {
        ...theme.typography.bodySmall,
        color: theme.colors.onSurfaceVariant,
        fontStyle: 'italic',
        marginTop: theme.spacing.lg,
        textAlign: 'center',
        opacity: 0.7,
      },
    },
  };
};
