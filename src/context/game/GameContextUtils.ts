import { CARD_IMAGES } from '../../../assets/images/tileImages';
import type { GameDifficulty, IGameCard } from '@/types';

/**
 * Creates a shuffled array of game cards for the selected difficulty.
 * Each image is duplicated to form pairs, and each card gets a unique, stable ID.
 *
 * @param {GameDifficulty} difficulty - The selected game difficulty.
 * @returns {IGameCard[]} Shuffled array of game cards.
 */
export function createCards(difficulty: GameDifficulty): IGameCard[] {
  if (!difficulty?.uniqueImages || difficulty.uniqueImages <= 0) {
    return [];
  }

  const selected = CARD_IMAGES.slice(0, difficulty.uniqueImages);
  const cards: IGameCard[] = selected.flatMap((img, pairId) => [
    {
      id: `card-${pairId}-a`,
      image: img,
      backImage: img,
      isFlipped: false,
      isMatched: false,
      pairId,
    },
    {
      id: `card-${pairId}-b`,
      image: img,
      backImage: img,
      isFlipped: false,
      isMatched: false,
      pairId,
    },
  ]);
  return shuffleEnhanced(cards);
}

/**
 * Shuffles an array using the Fisher-Yates algorithm.
 * Returns a new shuffled array, leaving the original untouched.
 *
 * @template T
 * @param {T[]} array - The array to shuffle.
 * @returns {T[]} A new shuffled array.
 */
export function shuffleEnhanced<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = result[i] as T;
    result[i] = result[j] as T;
    result[j] = temp;
  }
  return result;
}

/**
 * Calculates the player's match efficiency as a percentage.
 * Efficiency is the ratio of perfect flips (correct matches) to total flips.
 * Returns a value between 0 and 100.
 *
 * @param correctMatches - Number of correct matches made.
 * @param totalMoves - Total moves taken.
 * @returns Efficiency percentage (0-100).
 */
export function calculateEfficiency(correctMatches: number, totalMoves: number): number {
  if (totalMoves <= 0 || correctMatches < 0) {
    return 0;
  }
  const totalFlips = totalMoves * 2;
  const perfectFlips = correctMatches * 2;
  return Math.min(100, Math.round((perfectFlips / totalFlips) * 100));
}
