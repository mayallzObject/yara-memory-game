import { Dimensions, TextStyle, ViewStyle } from 'react-native';
import { type Theme } from '@/theme';

type WinModalTokens = {
  backdrop: ViewStyle;
  buttonContainer: ViewStyle;
  messageContainer: ViewStyle;
  modalContainer: ViewStyle;
  statItem: ViewStyle;
  statLabel: TextStyle;
  statValue: TextStyle;
  statsContainer: ViewStyle;
  victoryEmoji: TextStyle;
  victorySubtitle: TextStyle;
  victoryTitle: TextStyle;
};

const { width, height } = Dimensions.get('window');

export const createWinModalTokens = (theme: Theme): WinModalTokens => ({
  backdrop: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.cardBack,
    flex: 1,
    padding: theme.spacing.lg,
  },
  buttonContainer: {
    gap: theme.spacing.md,
    width: '100%',
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  modalContainer: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    maxHeight: height * 0.8,
    maxWidth: Math.min(width * 0.9, 400),
    padding: theme.spacing.xl,
    width: '100%',
    ...theme.shadows.xl,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    ...theme.typography.bodySmall,
    color: theme.colors.onSurfaceVariant,
    marginTop: theme.spacing.xs,
  },
  statValue: {
    ...theme.typography.headlineSmall,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: theme.spacing.xl,
    justifyContent: 'space-around',
    marginBottom: theme.spacing.xl,
    width: '100%',
  },
  victoryEmoji: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  victorySubtitle: {
    ...theme.typography.bodyLarge,
    color: theme.colors.onSurfaceVariant,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  victoryTitle: {
    ...theme.typography.headlineLarge,
    color: theme.colors.primary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
