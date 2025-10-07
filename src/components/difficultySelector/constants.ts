import { GameDifficulty } from '@/types';

export const DIFFICULTY_SELECTOR_LABELS = {
  headerTitle: 'Select Difficulty',
  headerSubtitle: 'Choose your challenge level',
  radiogroupLabel: 'Game difficulty selection',
  formatDifficultyLabel: (level: string) => level.toUpperCase(),
  accessibilityHint: (level: string) => `Select ${level} difficulty level`,
  getDifficultyDescription: (difficulty: GameDifficulty) =>
    `${difficulty.level} difficulty - ${difficulty.totalCards} cards`,
};
