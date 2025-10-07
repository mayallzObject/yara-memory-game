import { ReactNode } from 'react';

import type { PressableProps, TextStyle, ViewStyle } from 'react-native';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger' | 'outlined';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonBaseProps {
  disabled?: boolean;
  children: ReactNode;
  hapticType?: 'light' | 'medium' | 'heavy';
  animationDuration?: number;
}

export type ButtonContent = {
  label?: string;
  children?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export type ButtonProps = Omit<PressableProps, 'children'> &
  ButtonContent & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    loading?: boolean;
    accessibilityLabel?: string;
    hapticType?: 'light' | 'medium' | 'heavy';
    animationDuration?: number;
    iconOnly?: boolean;
  };

export interface ButtonTokens {
  container: ViewStyle;
  text: TextStyle;
  icon: ViewStyle;
  loader: ViewStyle;
}

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'leftIcon' | 'rightIcon'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export interface ButtonGroupProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  orientation?: 'horizontal' | 'vertical';
  spacing?: number;
}
