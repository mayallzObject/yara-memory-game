import type { GameDifficulty } from '@/types';

export interface DifficultySelectorProps {
  onSelect: (difficulty: GameDifficulty) => void;
  selected?: GameDifficulty | null;
  disabled?: boolean;
}
