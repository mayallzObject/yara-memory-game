import React, { useCallback, useMemo } from 'react';
import { AccessibilityInfo, Switch, SwitchProps } from 'react-native';
import { useTheme } from '../../theme/hooks/useTheme';

/**
 * ThemedSwitch component for Yara Memory Game.
 *
 * Accessible, theme-aware switch component for toggling settings.
 * Uses theme tokens for color, size, and layout.
 *
 * @param {object} props - ThemedSwitch props
 * @param {boolean} props.value - Switch state
 * @param {(value: boolean) => void} props.onValueChange - Change handler
 * @param {string} [props.size] - Switch size
 * @param {boolean} [props.disabled] - Disable switch
 * @returns {JSX.Element} Themed switch UI
 */

export interface ThemedSwitchProps extends Omit<SwitchProps, 'trackColor' | 'thumbColor'> {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  trackColor?: SwitchProps['trackColor'];
  thumbColor?: string;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  testID?: string;
}
export const ThemedSwitch = ({
  value,
  onValueChange,
  accessibilityLabel,
  accessibilityHint,
  trackColor: customTrackColor,
  thumbColor: customThumbColor,
  size = 'medium',
  disabled = false,
  testID,
  ...rest
}: ThemedSwitchProps) => {
  const { theme } = useTheme();

  const themeColors = useMemo(
    () => ({
      trackOff: theme.colors.outline,
      trackOn: theme.colors.primary,
      thumbOff: theme.colors.surface,
      thumbOn: theme.colors.onPrimary,
      trackDisabled: theme.colors.outline + '60',
      thumbDisabled: theme.colors.surface + '60',
    }),
    [theme.colors]
  );

  const trackColor = useMemo(
    () => ({
      false: disabled ? themeColors.trackDisabled : themeColors.trackOff,
      true: disabled ? themeColors.trackDisabled : themeColors.trackOn,
      ...customTrackColor,
    }),
    [disabled, themeColors, customTrackColor]
  );

  const thumbColor = useMemo(() => {
    if (customThumbColor) {
      return customThumbColor;
    }
    if (disabled) {
      return themeColors.thumbDisabled;
    }
    return value ? themeColors.thumbOn : themeColors.thumbOff;
  }, [value, disabled, customThumbColor, themeColors]);

  const computedAccessibilityLabel = useMemo(() => {
    if (accessibilityLabel) {
      return accessibilityLabel;
    }
    return `Switch, ${value ? 'on' : 'off'}`;
  }, [accessibilityLabel, value]);

  const computedAccessibilityHint = useMemo(() => {
    if (accessibilityHint) {
      return accessibilityHint;
    }
    return `Double tap to ${value ? 'turn off' : 'turn on'}`;
  }, [accessibilityHint, value]);

  const handleValueChange = useCallback(
    (newValue: boolean) => {
      if (disabled) {
        return;
      }

      onValueChange(newValue);

      const announcement = `Switch ${newValue ? 'on' : 'off'}`;
      AccessibilityInfo.announceForAccessibility(announcement);
    },
    [disabled, onValueChange]
  );

  const sizeProps = useMemo(() => {
    const sizeMap = {
      small: { transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] },
      medium: {},
      large: { transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] },
    };
    return sizeMap[size];
  }, [size]);

  return (
    <Switch
      value={value}
      onValueChange={handleValueChange}
      disabled={disabled}
      trackColor={trackColor}
      thumbColor={thumbColor}
      ios_backgroundColor={trackColor.false || undefined}
      accessible={true}
      accessibilityRole="switch"
      accessibilityLabel={computedAccessibilityLabel}
      accessibilityHint={computedAccessibilityHint}
      accessibilityState={{
        checked: value,
        disabled: disabled,
      }}
      accessibilityValue={{ text: value ? 'on' : 'off' }}
      importantForAccessibility="yes"
      testID={testID}
      style={[sizeProps, rest.style]}
      {...rest}
    />
  );
};

ThemedSwitch.displayName = 'ThemedSwitch';
