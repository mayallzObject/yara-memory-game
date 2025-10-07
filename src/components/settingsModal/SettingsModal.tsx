import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { useThemedStyles } from '@/theme';
import { createSettingsModalTokens } from './settingsModal.tokens';
import { useTheme } from '@/theme/hooks/useTheme';
import { useSettings } from '@/context';
import { ThemedSwitch } from '@/components/switch';
import { Button } from '@/components/button/Button';
import type { ThemeVariant } from '@/theme/types';

interface SimpleSettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

/**
 * SettingsModal component for Yara Memory Game.
 *
 * Modal for game settings (theme, haptics, animations, etc.).
 * Uses theme tokens and context for styling and state management.
 *
 * @param {object} props - SettingsModal props
 * @param {boolean} props.visible - Show/hide modal
 * @param {() => void} props.onClose - Close handler
 * @param {string} [props.testID] - For testing
 * @returns {JSX.Element} Settings modal UI
 */

export const SettingsModal = ({ visible, onClose }: SimpleSettingsModalProps) => {
  const styles = useThemedStyles(createSettingsModalTokens);

  const { theme, toggleTheme, variant, setVariant, setTheme } = useTheme();

  const { settings, updateSetting, resetSettings } = useSettings();

  const handleClose = () => onClose();
  const toggleDarkTheme = () => toggleTheme();
  const handleVariantChange = (newVariant: ThemeVariant) => {
    setVariant(newVariant);
  };
  const toggleAnimations = () => updateSetting('animationsEnabled', !settings.animationsEnabled);
  const toggleVibration = () => updateSetting('hapticsEnabled', !settings.hapticsEnabled);
  const handleReset = () => {
    setVariant('default');
    setTheme('dark');
    resetSettings();
  };

  const themeVariants: { name: ThemeVariant; label: string }[] = [
    { name: 'default', label: 'Default' },
    { name: 'ocean', label: 'Ocean' },
    { name: 'pride', label: 'Pride' },
    { name: 'sunset', label: 'Sunset' },
  ];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent={true}
    >
      <TouchableOpacity style={styles.modal.backdrop} activeOpacity={1} onPress={handleClose}>
        <TouchableOpacity
          style={styles.modal.modalContainer}
          activeOpacity={1}
          onPress={e => e.stopPropagation()}
        >
          <View style={styles.modal.header}>
            <Text style={styles.modal.title}>Game Settings</Text>
            <TouchableOpacity
              onPress={handleClose}
              style={styles.modal.closeButton}
              testID="settings-close-button"
            >
              <Text style={styles.modal.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modal.settingsList}>
            <View style={styles.modal.settingItem}>
              <View style={styles.modal.settingInfo}>
                <Text style={styles.modal.settingLabel}>🌓 Dark Theme</Text>
                <Text style={styles.modal.settingDescription}>Use dark appearance</Text>
              </View>
              <ThemedSwitch
                size="small"
                value={theme.isDark}
                onValueChange={toggleDarkTheme}
                accessibilityLabel="Toggle dark theme"
                accessibilityHint="Enable or disable dark theme"
                testID="theme-toggle-switch"
              />
            </View>

            <View style={styles.modal.themeVariantSection}>
              <Text style={styles.modal.settingLabel}>🎨 Theme Variant</Text>
              <Text style={styles.modal.settingDescription}>
                Choose your preferred color scheme
              </Text>
              <View style={styles.modal.variantButtonsContainer}>
                {[0, 2].map(rowStart => (
                  <View key={rowStart} style={styles.modal.variantRow}>
                    {themeVariants.slice(rowStart, rowStart + 2).map(themeVariant => (
                      <View key={themeVariant.name} style={styles.modal.variantButtonWrapper}>
                        <Button
                          onPress={() => handleVariantChange(themeVariant.name)}
                          variant={variant === themeVariant.name ? 'primary' : 'secondary'}
                          size="xs"
                          fullWidth={false}
                          accessibilityLabel={`Switch to ${themeVariant.label} theme variant`}
                        >
                          {themeVariant.label}
                        </Button>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.modal.settingItem}>
              <View style={styles.modal.settingInfo}>
                <Text style={styles.modal.settingLabel}>🎬 Animations</Text>
                <Text style={styles.modal.settingDescription}>Card flip and button animations</Text>
              </View>
              <ThemedSwitch
                size="small"
                value={settings.animationsEnabled}
                onValueChange={toggleAnimations}
                accessibilityLabel="Toggle animations"
                accessibilityHint="Enable or disable card flip animations"
                testID="animations-toggle-switch"
              />
            </View>

            <View style={styles.modal.settingItem}>
              <View style={styles.modal.settingInfo}>
                <Text style={styles.modal.settingLabel}>📱 Vibration</Text>
                <Text style={styles.modal.settingDescription}>
                  Haptic feedback for interactions
                </Text>
              </View>
              <ThemedSwitch
                size="small"
                value={settings.hapticsEnabled}
                onValueChange={toggleVibration}
                accessibilityLabel="Toggle vibration"
                accessibilityHint="Enable or disable haptic feedback"
                testID="vibration-toggle-switch"
              />
            </View>
          </View>

          <Button
            onPress={handleReset}
            variant="secondary"
            size="lg"
            label="Reset to Defaults"
            fullWidth={false}
            accessibilityLabel="Reset to defaults"
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

SettingsModal.displayName = 'SettingsModal';
