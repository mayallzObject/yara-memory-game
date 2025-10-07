import React, { useState } from 'react';

import { Button } from '@/components/button/Button';

import { SettingsModal } from './SettingsModal';

/**
 * FloatingSettingsButton component for Yara Memory Game.
 *
 * Floating button to open the settings modal. Uses theme tokens for styling and accessibility.
 *
 * @param {object} props - FloatingSettingsButton props
 * @param {() => void} [props.onPress] - Callback to open the settings modal
 * @param {string} [props.testID] - For testing
 * @returns {JSX.Element} Floating settings button UI
 */

export const FloatingSettingsButton = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handlePress = () => setIsModalVisible(true);
  const handleCloseModal = () => setIsModalVisible(false);

  return (
    <>
      <Button
        size="xs"
        variant="tertiary"
        onPress={handlePress}
        label="Settings"
        accessibilityHint="Opens game settings menu"
        testID="floating-settings-button"
      />
      <SettingsModal visible={isModalVisible} onClose={handleCloseModal} />
    </>
  );
};

FloatingSettingsButton.displayName = 'FloatingSettingsButton';
