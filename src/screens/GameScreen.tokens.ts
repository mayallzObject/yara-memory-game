import { scale, verticalScale } from '@/theme';
import { getShadowStyle } from '@/theme/spacing/spacing';
import type { Theme } from '@/theme/types';
import { TextStyle, ViewStyle } from 'react-native';

type GameScreenTokens = {
  container: ViewStyle;
  headerContainer: ViewStyle;
  gameContainer: ViewStyle;
  selectorContainer: ViewStyle;
  floatingButtonBar: ViewStyle;
  borderedContainer: ViewStyle;
  statsContainer: ViewStyle;
  statItem: ViewStyle;
  statLabel: TextStyle;
  statValue: TextStyle;
  divider: ViewStyle;
  gridContainer: ViewStyle;
};

export const createGameScreenTokens = (theme: Theme): GameScreenTokens => {
  const shadowStyle = getShadowStyle({
    color: theme.colors.primary,
    offset: { width: 0, height: 8 },
    opacity: 0.45,
    radius: 16,
    elevation: 10,
  });

  return {
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      alignItems: 'center',
      paddingVertical: theme.spacing.xl,
      paddingHorizontal: theme.spacing.xl,
      marginTop: theme.spacing.sm,
    },

    headerContainer: {
      marginTop: theme.spacing.xl,
      marginBottom: theme.spacing.xl * 1.5,
    },
    gameContainer: {
      alignItems: 'center',
      width: '100%',
      flex: 1,
      justifyContent: 'center',
    },
    selectorContainer: {
      alignItems: 'center',
      width: '100%',
      marginTop: theme.spacing.md,
    },
    floatingButtonBar: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginBottom: theme.spacing.sm,
      width: '100%',
    },
    borderedContainer: {
      ...shadowStyle,
      minWidth: scale(320),
      height: verticalScale(400),
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.lg,
      marginTop: theme.spacing.md,
      marginBottom: theme.spacing.xl,
    },
    statsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.lg,
      paddingBottom: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      height: verticalScale(55),
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.outline,
    },
    statItem: {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.pressOverlay,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
    },
    statLabel: {
      ...theme.typography.labelExtraSmall,
      color: theme.colors.primary,
      fontWeight: '600',
    } as TextStyle,
    statValue: {
      ...theme.typography.labelSmall,
      color: theme.colors.primary,
      fontWeight: '700',
    } as TextStyle,
    divider: {
      height: 1,
      width: '100%',
      backgroundColor: theme.colors.outline,
      marginVertical: theme.spacing.md,
      opacity: 0.2,
    },
    gridContainer: {
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.surface,
    },
  };
};
