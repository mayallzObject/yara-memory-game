import React from 'react';
import { Text, View } from 'react-native';
import { createGameScreenTokens } from '../GameScreen.tokens';
import { useThemedStyles } from '@/theme';
import { Button } from '@/components';

type GameStatsProps = {
  moves: number;
  difficulty: {
    uniqueImages: number;
  };
  resetLocked: boolean;
  matched: number;
  handleResetPress: () => void;
};

export const GameStats = ({
  moves,
  difficulty,
  resetLocked,
  matched,
  handleResetPress,
}: GameStatsProps) => {
  const styles = useThemedStyles(createGameScreenTokens);

  return (
    <View style={styles.statsContainer}>
      <Button
        label="Reset"
        size="sm"
        disabled={resetLocked}
        variant="outlined"
        onPress={handleResetPress}
        accessibilityLabel="Reset the game"
        accessibilityHint="Resets the current game to play again with the same difficulty"
      />
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>Move</Text>
        <Text style={styles.statValue}>{moves}</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>Matched</Text>
        <Text style={styles.statValue}>
          {matched} / {difficulty.uniqueImages}
        </Text>
      </View>
    </View>
  );
};
