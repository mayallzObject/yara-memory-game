import React, { StrictMode } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { Spacing, ThemeProvider, useTheme } from '@/theme';

import GameScreen from '@/screens/GameScreen';
import { GameProvider, SettingsProvider } from '@/context';
import { ErrorBoundary } from '@/components/ErrorBoundary';

const ThemedApp = () => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} translucent={true} />
      <View style={styles.safeArea}>
        <GameScreen />
      </View>
    </View>
  );
};

ThemedApp.displayName = 'ThemedApp';

const App = () => (
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider initialTheme="dark">
        <SettingsProvider>
          <GameProvider>
            <ThemedApp />
          </GameProvider>
        </SettingsProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>
);

App.displayName = 'App';

export default App;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
  },
  safeArea: {
    alignItems: 'center',
    flex: 1,
    marginTop: Spacing.xl,
    width: '100%',
  },
});
