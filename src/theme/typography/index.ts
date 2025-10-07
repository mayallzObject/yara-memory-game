import { FontWeights } from './fontWeights';
import { FontFamilies } from './fontFamilies';
import { LineHeights } from './lineHeights';
import { LetterSpacing } from './letterSpacing';
import { TextStyle } from 'react-native';
import { scaleFont } from './scaleFont';

export { scale, verticalScale, moderateScale, scaleFont } from './scaleFont';

export const Typography = {
  displayLarge: {
    fontSize: scaleFont(57),
    lineHeight: scaleFont(57 * LineHeights.tight),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.tight,
  } satisfies TextStyle,
  displayMedium: {
    fontSize: scaleFont(45),
    lineHeight: scaleFont(45 * LineHeights.tight),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  displaySmall: {
    fontSize: scaleFont(36),
    lineHeight: scaleFont(36 * LineHeights.tight),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  headlineLarge: {
    fontSize: scaleFont(32),
    lineHeight: scaleFont(32 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  headlineMedium: {
    fontSize: scaleFont(28),
    lineHeight: scaleFont(28 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  headlineSmall: {
    fontSize: scaleFont(24),
    lineHeight: scaleFont(24 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  titleLarge: {
    fontSize: scaleFont(22),
    lineHeight: scaleFont(22 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  titleMedium: {
    fontSize: scaleFont(18),
    lineHeight: scaleFont(18 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.wide,
  } satisfies TextStyle,
  titleSmall: {
    fontSize: scaleFont(16),
    lineHeight: scaleFont(16 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.wide,
  } satisfies TextStyle,
  labelLarge: {
    fontSize: scaleFont(16),
    lineHeight: scaleFont(16 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.wide,
  } satisfies TextStyle,
  labelMedium: {
    fontSize: scaleFont(14),
    lineHeight: scaleFont(14 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.wide,
  } satisfies TextStyle,
  labelSmall: {
    fontSize: scaleFont(12),
    lineHeight: scaleFont(12 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.wider,
  } satisfies TextStyle,
  labelExtraSmall: {
    fontSize: scaleFont(10),
    lineHeight: scaleFont(10 * LineHeights.normal),
    fontWeight: FontWeights.bold,
    fontFamily: FontFamilies.bold,
    letterSpacing: LetterSpacing.wider,
  } satisfies TextStyle,
  bodyLarge: {
    fontSize: scaleFont(16),
    lineHeight: scaleFont(16 * LineHeights.relaxed),
    fontWeight: FontWeights.regular,
    fontFamily: FontFamilies.regular,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  bodyMedium: {
    fontSize: scaleFont(14),
    lineHeight: scaleFont(14 * LineHeights.relaxed),
    fontWeight: FontWeights.regular,
    fontFamily: FontFamilies.regular,
    letterSpacing: LetterSpacing.normal,
  } satisfies TextStyle,
  bodySmall: {
    fontSize: scaleFont(12),
    lineHeight: scaleFont(12 * LineHeights.relaxed),
    fontWeight: FontWeights.regular,
    fontFamily: FontFamilies.regular,
    letterSpacing: LetterSpacing.wide,
  } satisfies TextStyle,
  caption: {
    fontSize: scaleFont(10),
    lineHeight: scaleFont(10 * LineHeights.normal),
    fontWeight: FontWeights.regular,
    fontFamily: FontFamilies.regular,
    letterSpacing: LetterSpacing.wide,
  } satisfies TextStyle,
} as const;
