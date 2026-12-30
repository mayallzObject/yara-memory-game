import { GAME_DIFFICULTIES } from '@/constants/game';

import { createGameActions } from '../GameContextActions';
import { gameReducer, initialState } from '../GameContextReducer';
import type { GameState } from '../GameContextTypes';

const start = (): GameState =>
  gameReducer(initialState, { type: 'SELECT_DIFFICULTY', difficulty: GAME_DIFFICULTIES.easy });

const flip = (state: GameState, id: string): GameState =>
  gameReducer(state, { type: 'FLIP_CARD', id });

const cardById = (state: GameState, id: string) => state.cards.find(card => card.id === id);

describe('gameReducer', () => {
  it('deals two cards for every image', () => {
    const state = start();

    expect(state.status).toBe('playing');
    expect(state.cards).toHaveLength(8);
    [0, 1, 2, 3].forEach(pairId => {
      expect(state.cards.filter(card => card.pairId === pairId)).toHaveLength(2);
    });
  });

  it('flips only the chosen card and keeps the others unchanged', () => {
    const before = start();
    const after = flip(before, 'card-0-a');

    expect(cardById(after, 'card-0-a')?.isFlipped).toBe(true);
    before.cards
      .filter(card => card.id !== 'card-0-a')
      .forEach(card => expect(cardById(after, card.id)).toBe(card));
    expect(after.moves).toBe(0);
  });

  it('ignores a card that is already flipped', () => {
    const state = flip(start(), 'card-0-a');

    expect(flip(state, 'card-0-a')).toBe(state);
  });

  it('keeps a matching pair and counts one move', () => {
    const state = flip(flip(start(), 'card-0-a'), 'card-0-b');

    expect(cardById(state, 'card-0-a')?.isMatched).toBe(true);
    expect(cardById(state, 'card-0-b')?.isMatched).toBe(true);
    expect(state).toMatchObject({ matched: 1, moves: 1, flipped: [], pendingFlipBack: false });
  });

  it('locks the board after a wrong pair', () => {
    const state = flip(flip(start(), 'card-0-a'), 'card-1-a');

    expect(state).toMatchObject({ matched: 0, moves: 1, pendingFlipBack: true });
    expect(flip(state, 'card-2-a')).toBe(state);
  });

  it('turns a wrong pair back and unlocks the board', () => {
    const wrongPair = flip(flip(start(), 'card-0-a'), 'card-1-a');
    const state = gameReducer(wrongPair, { type: 'FLIP_BACK' });

    expect(state.cards.some(card => card.isFlipped)).toBe(false);
    expect(state).toMatchObject({ flipped: [], pendingFlipBack: false });
  });

  it('is won when every pair is found', () => {
    const state = [0, 1, 2, 3].reduce(
      (current, pairId) => flip(flip(current, `card-${pairId}-a`), `card-${pairId}-b`),
      start()
    );

    expect(state).toMatchObject({ status: 'won', matched: 4, moves: 4 });
  });

  it('starts over with the same difficulty on reset', () => {
    const played = flip(flip(start(), 'card-0-a'), 'card-1-a');
    const state = gameReducer(played, { type: 'RESET' });

    expect(state).toMatchObject({
      status: 'playing',
      matched: 0,
      moves: 0,
      pendingFlipBack: false,
      difficulty: GAME_DIFFICULTIES.easy,
    });
    expect(state.cards.every(card => !card.isFlipped && !card.isMatched)).toBe(true);
  });
});

describe('createGameActions', () => {
  it('dispatches the card id when a card is flipped', () => {
    const dispatch = jest.fn();
    createGameActions(dispatch).flipCard('card-0-a');

    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'FLIP_CARD', id: 'card-0-a' })
    );
  });
});
