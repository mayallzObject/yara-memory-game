import { GameDifficulty } from '@/types';

export const GAME_DIFFICULTIES: Record<'easy' | 'medium' | 'hard', GameDifficulty> = {
  easy: {
    level: 'easy',
    gridRows: 4,
    gridCols: 2,
    totalCards: 8,
    uniqueImages: 4,
  },
  medium: {
    level: 'medium',
    gridRows: 4,
    gridCols: 3,
    totalCards: 12,
    uniqueImages: 6,
  },
  hard: {
    level: 'hard',
    gridRows: 4,
    gridCols: 4,
    totalCards: 16,
    uniqueImages: 8,
  },
};
