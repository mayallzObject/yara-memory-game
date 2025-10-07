import type { ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export interface GridTokens {
  container: ViewStyle;
  gridWrapper: ViewStyle;
  gridContainer: ViewStyle;
}

export const createGridTokens = (theme: Theme): GridTokens => ({
  container: {
    alignItems: 'center',
  },
  gridWrapper: {
    flexDirection: 'row',
    columnGap: theme.spacing.sm,
  },
  gridContainer: {
    rowGap: theme.spacing.sm,
    flexDirection: 'column',
  },
});
