import React from 'react';
import { View } from 'react-native';

import { useThemedStyles } from '@/theme';
import { useGameActions, useGameValue } from '@/context';
import {
  Button,
  Card,
  DifficultySelector,
  FloatingSettingsButton,
  Grid,
  Header,
  WinModal,
} from '@/components';
import {
  selectCards,
  selectGameDifficulty,
  selectMatched,
  selectStatus,
} from '@/context/game/GameContextSelectors';
import { useShadows } from '@/hooks/useShadows';
import { flipBackAnimationDuration, resetLockDuration } from '@/context/game/constants';
import { useInteractionLock } from '@/hooks/useInteractionLock';
import { useHaptics } from '@/hooks/useHaptics';
import { IGameCard } from '@/types';

import { createGameScreenTokens } from './GameScreen.tokens';
import { useGameStats } from './hooks/useGameStats';
import { GameStats } from './components/GameStats';
import { TILE_IMAGES } from 'assets/images/tileImages';

const GameScreen = () => {
  const { buttonPress } = useHaptics();

  const styles = useThemedStyles(createGameScreenTokens);

  const shadowStyle = useShadows('xl');

  const cards = useGameValue(selectCards);
  const status = useGameValue(selectStatus);
  const matched = useGameValue(selectMatched);
  const difficulty = useGameValue(selectGameDifficulty);

  const { selectDifficulty, flipCard, reset } = useGameActions();

  const { locked, lock, cancel } = useInteractionLock(flipBackAnimationDuration);
  const { locked: resetLocked, lock: resetLock } = useInteractionLock(resetLockDuration);

  const gameStats = useGameStats();

  const flippedUnmatched = React.useMemo(
    () => cards.filter(c => c.isFlipped && !c.isMatched),
    [cards]
  );

  const handleCardPress = React.useCallback(
    (card: IGameCard) => {
      flipCard(card.id);

      if (flippedUnmatched.length === 1 && !card.isMatched) {
        const firstCard = flippedUnmatched[0];
        const isMismatch = firstCard && firstCard.image !== card.image;

        if (isMismatch) {
          lock();
        }
      }
    },
    [flipCard, flippedUnmatched, lock]
  );

  const handleResetPress = React.useCallback(() => {
    cancel();
    buttonPress();
    reset();
    resetLock();
  }, [buttonPress, reset, resetLock, cancel]);

  return (
    <View style={styles.container}>
      <View style={styles.floatingButtonBar}>
        <FloatingSettingsButton />
      </View>
      <View style={styles.headerContainer}>
        <Header title="Yara Memory Game" size="md" />
      </View>

      {status === 'selecting' || !difficulty ? (
        <View style={styles.selectorContainer}>
          <DifficultySelector onSelect={selectDifficulty} selected={difficulty} />
        </View>
      ) : (
        <>
          <View style={[styles.borderedContainer, shadowStyle]}>
            <GameStats
              moves={gameStats.moves}
              difficulty={gameStats.difficulty!}
              resetLocked={resetLocked}
              matched={matched}
              handleResetPress={handleResetPress}
            />
            <View style={styles.gridContainer}>
              <Grid columns={difficulty.gridCols} rows={difficulty.gridRows}>
                {cards.map(card => (
                  <Card
                    key={card.id}
                    card={card}
                    size="medium"
                    onPress={() => handleCardPress(card)}
                    disabled={locked}
                    backImage={TILE_IMAGES.prideLogo}
                  />
                ))}
              </Grid>
            </View>
          </View>
          <Button
            label="Change Difficulty"
            size="lg"
            variant="tertiary"
            onPress={() => selectDifficulty(undefined)}
            accessibilityLabel="Change game difficulty"
            accessibilityHint="Opens the difficulty selection screen"
          />
        </>
      )}

      <WinModal />
    </View>
  );
};

export default GameScreen;
