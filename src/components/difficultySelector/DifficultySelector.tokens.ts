import { getShadowStyle } from '@/theme/spacing/spacing';
import type { Theme } from '@/theme';

export const createDifficultySelectorTokens = (theme: Theme) => {
  const shadowStyle = getShadowStyle({
    color: theme.colors.primary,
    offset: { width: 0, height: 8 },
    opacity: 0.25,
    radius: 16,
    elevation: 10,
  });

  return {
    buttonContainer: {
      gap: theme.spacing.md,
    },
    headerContainer: {
      marginTop: theme.spacing.md,
      marginBottom: theme.spacing.xl,
    },
    borderedContainer: {
      ...shadowStyle,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      padding: theme.spacing.lg,
    },
  };
};
