import { Typography } from './index';
import { FontWeights } from './fontWeights';
import { FontFamilies } from './fontFamilies';
import { LineHeights } from './lineHeights';
import { LetterSpacing } from './letterSpacing';
import type { TextStyle } from 'react-native';

export type TypographyStyle = keyof typeof Typography;
export type FontWeightKey = keyof typeof FontWeights;
export type FontFamilyKey = keyof typeof FontFamilies;
export type LineHeightKey = keyof typeof LineHeights;
export type LetterSpacingKey = keyof typeof LetterSpacing;

export type TypographyToken = {
  fontSize: number;
  lineHeight: number;
  fontWeight: string;
  fontFamily: string;
  letterSpacing: number;
} & TextStyle;
