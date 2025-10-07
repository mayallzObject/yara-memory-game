import { ImageSourcePropType } from 'react-native';

export interface IGameCard {
  id: string;
  image: ImageSourcePropType;
  isFlipped: boolean;
  isMatched: boolean;
  pairId?: number;
}

export type GameDifficultyOptions = 'easy' | 'medium' | 'hard';

export interface GameDifficulty {
  level: GameDifficultyOptions;
  gridRows: number;
  gridCols: number;
  totalCards: number;
  uniqueImages: number;
}
