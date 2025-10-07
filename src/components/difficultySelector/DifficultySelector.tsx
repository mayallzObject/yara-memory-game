import React, { memo, useCallback } from 'react';
import { View } from 'react-native';

import { useShadows } from '@/hooks/useShadows';
import { useThemedStyles } from '@/theme';
import { GameDifficulty } from '@/types';
import { GAME_DIFFICULTIES } from '@/constants';

import { DIFFICULTY_SELECTOR_LABELS } from './constants';
import { createDifficultySelectorTokens } from './DifficultySelector.tokens';
import type { DifficultySelectorProps } from './DifficultySelctor.types';
import { Button } from '../button';
import { Header } from '../header';

/**
 * DifficultySelector component for Yara Memory Game.
 *
 * Accessible difficulty selection component.
 * Renders buttons for each difficulty level and handles selection state.
 *
 * @param {object} props - DifficultySelector props
 * @param {Difficulty} [props.selected] - Currently selected difficulty
 * @param {(difficulty: Difficulty) => void} props.onSelect - Difficulty select handler
 * @param {boolean} [props.disabled] - Disable selection
 * @returns {JSX.Element} Difficulty selection UI
 */

export const DifficultySelector = memo(
  ({ onSelect, selected, disabled = false }: DifficultySelectorProps) => {
    const shadowStyle = useShadows('xl');
    const tokens = useThemedStyles(createDifficultySelectorTokens);

    const handleSelection = useCallback(
      (difficulty: GameDifficulty) => {
        if (disabled) {
          return;
        }
        if (!difficulty || !difficulty.level) {
          console.warn('Invalid difficulty selected:', difficulty);
          return;
        }

        onSelect(difficulty);
      },
      [onSelect, disabled]
    );

    return (
      <View
        style={[tokens.borderedContainer, shadowStyle]}
        accessibilityRole="radiogroup"
        accessibilityLabel={DIFFICULTY_SELECTOR_LABELS.radiogroupLabel}
      >
        <View style={tokens.headerContainer}>
          <Header
            title={DIFFICULTY_SELECTOR_LABELS.headerTitle}
            subtitle={DIFFICULTY_SELECTOR_LABELS.headerSubtitle}
            size="sm"
          />
        </View>
        <View style={tokens.buttonContainer}>
          {Object.values(GAME_DIFFICULTIES).map(difficulty => (
            <Button
              key={difficulty.level}
              onPress={() => handleSelection(difficulty)}
              variant="primary"
              size="lg"
              fullWidth
              disabled={disabled}
              accessibilityRole="radio"
              accessibilityState={{
                selected: selected?.level === difficulty.level,
                disabled: disabled,
              }}
              accessibilityLabel={DIFFICULTY_SELECTOR_LABELS.getDifficultyDescription(difficulty)}
              accessibilityHint={DIFFICULTY_SELECTOR_LABELS.accessibilityHint(difficulty.level)}
            >
              {DIFFICULTY_SELECTOR_LABELS.formatDifficultyLabel(difficulty.level)}
            </Button>
          ))}
        </View>
      </View>
    );
  }
);

DifficultySelector.displayName = 'DifficultySelector';
