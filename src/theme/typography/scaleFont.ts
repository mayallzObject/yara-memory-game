import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

export const scale = (size: number): number => {
  return (width / guidelineBaseWidth) * size;
};

export const verticalScale = (size: number): number => {
  return (height / guidelineBaseHeight) * size;
};

export const moderateScale = (size: number, factor: number = 0.5): number => {
  return size + (scale(size) - size) * factor;
};

export const scaleFont = (size: number): number => {
  const scaled = scale(size);
  return Math.round(PixelRatio.roundToNearestPixel(scaled));
};
