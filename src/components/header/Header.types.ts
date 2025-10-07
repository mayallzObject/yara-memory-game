import type { TextProps } from 'react-native';

export type HeaderSize = 'sm' | 'md' | 'lg';

export interface HeaderProps extends TextProps {
  title?: string;
  subtitle?: string;
  center?: boolean;
  size?: HeaderSize;
}
