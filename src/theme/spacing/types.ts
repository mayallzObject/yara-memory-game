import { BorderRadius, Shadows, Spacing } from './spacing';

export interface ShadowValue {
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export type SpacingKey = keyof typeof Spacing;
export type BorderRadiusKey = keyof typeof BorderRadius;
export type ShadowKey = keyof typeof Shadows;
export type ShadowsType = Record<ShadowKey, ShadowValue>;
