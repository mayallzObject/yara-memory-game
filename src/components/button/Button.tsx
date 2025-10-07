import React, { forwardRef, useMemo } from 'react';

import { Pressable, Text } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

import { useThemedStyles } from '@/theme';

import { ButtonBase } from './ButtonBase';
import { ButtonLoader } from './ButtonLoader';
import { createButtonTokens } from './Button.tokens';
import type { ButtonProps } from './Button.types';

/**
 * Button component for Yara Memory Game.
 *
 * Extends all React Native Pressable props.
 * Renders a themed, accessible button with loading and disabled states.
 *
 * @param {object} props - Button props (extends Pressable props)
 * @param {string} [props.label] - The button text
 * @param {boolean} [props.loading] - If true, shows a loading indicator
 * @param {string} [props.size] - Button size (e.g., 'sm', 'md', 'lg')
 * @param {string} [props.variant] - Button variant (e.g., 'primary', 'secondary', 'tertiary')
 * @param {boolean} [props.iconOnly] - If true, renders only the icon
 * @param {string} [props.hapticType] - Haptic feedback type
 * @param {number} [props.animationDuration] - Animation duration in ms
 * @returns {JSX.Element} Themed button component
 *
 * @see https://reactnative.dev/docs/pressable
 */

export const Button = forwardRef<React.ComponentRef<typeof Pressable>, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      label,
      children,
      style,
      accessibilityLabel,
      hapticType = 'light',
      animationDuration = 150,
      iconOnly = false,
      ...pressableProps
    },
    ref
  ) => {
    const tokens = useThemedStyles(createButtonTokens);

    const textStyle: TextStyle = useMemo(
      () => tokens.getTextStyle(variant, size),
      [tokens, variant, size]
    );
    const baseContainerStyle: ViewStyle = useMemo(
      () =>
        tokens.getContainerStyle(variant, size, {
          fullWidth: !!fullWidth,
          disabled: !!disabled,
          loading: !!loading,
        }),
      [tokens, variant, size, fullWidth, disabled, loading]
    );

    const computedAccessibilityLabel =
      accessibilityLabel ||
      label ||
      (typeof children === 'string' ? children : undefined) ||
      (iconOnly ? 'Button' : undefined);

    const accessibilityProps = {
      accessibilityRole: 'button' as const,
      accessibilityLabel: computedAccessibilityLabel,
      accessibilityState: { disabled: disabled || loading },
    };

    const buttonContent = label ? (
      <Text style={textStyle}>{label}</Text>
    ) : typeof children === 'string' ? (
      <Text style={textStyle}>{children}</Text>
    ) : (
      children
    );

    return (
      <ButtonBase
        ref={ref}
        disabled={disabled || loading}
        style={baseContainerStyle}
        hapticType={hapticType}
        animationDuration={animationDuration}
        {...accessibilityProps}
        {...pressableProps}
      >
        {loading ? (
          <ButtonLoader size={Number(tokens.sizes[size].container.minHeight)} />
        ) : (
          buttonContent
        )}
      </ButtonBase>
    );
  }
);
Button.displayName = 'Button';
