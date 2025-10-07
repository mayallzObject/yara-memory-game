import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export type GridVariant = 'default' | 'minimal' | 'elevated' | 'bordered' | 'contained';
export type GridSize = 'sm' | 'md' | 'lg';

export interface GridProps {
  columns: number;
  rows: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}
