import React, { memo } from 'react';
import { Modal, Text, View } from 'react-native';

import { useThemedStyles } from '@/theme';
import { useGameActions, useGameValue } from '@/context';
import { Button } from '@/components/button/Button';
import {
  selectGameStats,
  selectIsComplete,
  selectMatched,
  selectMoves,
} from '@/context/game/GameContextSelectors';

import { createWinModalTokens } from './WinModal.tokens';
import { WIN_MODAL_LABELS } from './constants';

/**
 * WinModal component for Yara Memory Game.
 *
 * Modal shown when the game is won. Displays stats, victory message, and action buttons.
 * Uses theme tokens for styling.
 *
 * @returns {JSX.Element} Win modal UI
 */

export const WinModal = memo(() => {
  const tokens = useThemedStyles(createWinModalTokens);

  const isVisible = useGameValue(selectIsComplete);
  const moves = useGameValue(selectMoves);
  const matched = useGameValue(selectMatched);
  const stats = useGameValue(selectGameStats);

  const { reset, selectDifficulty } = useGameActions();

  const handleTryAgain = () => reset();

  const handleChangeDifficulty = () => selectDifficulty(undefined);

  if (!isVisible) {
    return null;
  }

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
      accessible={true}
      accessibilityViewIsModal={true}
    >
      <View style={tokens.backdrop}>
        <View style={tokens.modalContainer}>
          <View style={tokens.messageContainer}>
            <Text style={tokens.victoryEmoji}>🎉</Text>
            <Text style={tokens.victoryTitle}>{WIN_MODAL_LABELS.victoryTitle}</Text>
            <Text style={tokens.victorySubtitle}>{WIN_MODAL_LABELS.victorySubtitle(moves)}</Text>
          </View>

          <View style={tokens.statsContainer}>
            <View style={tokens.statItem}>
              <Text style={tokens.statValue}>{moves}</Text>
              <Text style={tokens.statLabel}>{WIN_MODAL_LABELS.moves}</Text>
            </View>
            <View style={tokens.statItem}>
              <Text style={tokens.statValue}>{matched}</Text>
              <Text style={tokens.statLabel}>{WIN_MODAL_LABELS.pairs}</Text>
            </View>
            <View style={tokens.statItem}>
              <Text style={tokens.statValue}>{Math.round(stats.efficiency) ?? 100}%</Text>
              <Text style={tokens.statLabel}>{WIN_MODAL_LABELS.efficiency}</Text>
            </View>
          </View>

          <View style={tokens.buttonContainer}>
            <Button
              onPress={handleTryAgain}
              variant="primary"
              size="lg"
              label={WIN_MODAL_LABELS.tryAgain}
              fullWidth
              accessibilityLabel={WIN_MODAL_LABELS.tryAgainAccessibilityLabel}
              accessibilityHint={WIN_MODAL_LABELS.tryAgainAccessibilityHint}
            />
            <Button
              onPress={handleChangeDifficulty}
              variant="secondary"
              size="lg"
              fullWidth
              label={WIN_MODAL_LABELS.changeDifficulty}
              accessibilityLabel={WIN_MODAL_LABELS.changeDifficultyAccessibilityLabel}
              accessibilityHint={WIN_MODAL_LABELS.changeDifficultyAccessibilityHint}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
});

WinModal.displayName = 'WinModal';
