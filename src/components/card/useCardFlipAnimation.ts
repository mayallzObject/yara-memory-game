import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { useAnimation } from '@/hooks/useAnimation';

/**
 * useCardFlipAnimation
 *
 * Custom React hook to manage front and back flip animations for a memory card.
 * Returns animated values for front, back, and scale, and updates them based on the flipped state.
 *
 * @param {boolean} isFlipped - Whether the card is currently flipped
 * @returns {object} Animated values: { frontAnimatedValue, backAnimatedValue, scaleValue }
 */
export function useCardFlipAnimation(isFlipped: boolean) {
  const animation = useAnimation();

  const frontAnimatedValue = useRef(animation.createAnimatedValue(1)).current;
  const backAnimatedValue = useRef(animation.createAnimatedValue(0)).current;
  const scaleValue = useRef(animation.createAnimatedValue(1)).current;

  useEffect(() => {
    const duration = animation.durations.normal;
    if (isFlipped) {
      animation.animateParallel([
        Animated.timing(frontAnimatedValue, {
          toValue: 1,
          duration: animation.getAnimationDuration(duration),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(backAnimatedValue, {
          toValue: 0,
          duration: animation.getAnimationDuration(duration),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]);
    } else {
      animation.animateParallel([
        Animated.timing(frontAnimatedValue, {
          toValue: 0,
          duration: animation.getAnimationDuration(duration),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(backAnimatedValue, {
          toValue: 1,
          duration: animation.getAnimationDuration(duration),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]);
    }
  }, [isFlipped, animation, frontAnimatedValue, backAnimatedValue]);

  return { frontAnimatedValue, backAnimatedValue, scaleValue };
}
