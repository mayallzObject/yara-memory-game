import { useCallback, useMemo, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { useSettings } from '@/context';

export interface AnimationConfig {
  duration?: number;
  easing?: (value: number) => number;
  delay?: number;
  useNativeDriver?: boolean;
}

/**
 * useAnimation hook for Yara Memory Game.
 *
 * Provides a unified, theme-aware API for creating and controlling React Native Animated values.
 * Respects global animation settings (e.g., reduced motion) and theme durations.
 *
 * @returns {object} Animation API with helpers:
 *   - createAnimatedValue: Create a new Animated.Value
 *   - animate: Run a timing animation
 *   - animateParallel: Run animations in parallel
 *   - animateSequence: Run animations in sequence
 *   - animateSpring: Run a spring animation
 *   - animateLoop: Create a looping animation
 *   - shouldAnimate: Whether animations are enabled
 *   - getAnimationDuration: Get scaled duration
 *   - durations: Predefined durations (fast, normal, slow)
 */
export const useAnimation = () => {
  const { shouldAnimate, getAnimationDuration } = useSettings();

  const createAnimatedValue = useCallback((initialValue: number = 0) => {
    return new Animated.Value(initialValue);
  }, []);

  const animate = useCallback(
    (
      animatedValue: Animated.Value,
      toValue: number,
      config: AnimationConfig = {}
    ): Promise<void> => {
      return new Promise(resolve => {
        if (!shouldAnimate) {
          animatedValue.setValue(toValue);
          resolve();
          return;
        }

        const {
          duration = 300,
          easing = Easing.out(Easing.ease),
          delay = 0,
          useNativeDriver = true,
        } = config;

        const scaledDuration = getAnimationDuration(duration);

        const animation = Animated.timing(animatedValue, {
          toValue,
          duration: scaledDuration,
          easing,
          delay,
          useNativeDriver,
        });

        animation.start(({ finished }) => {
          if (finished) {
            resolve();
          }
        });
      });
    },
    [shouldAnimate, getAnimationDuration]
  );

  const animateParallel = useCallback(
    (animations: Animated.CompositeAnimation[]): Promise<void> => {
      return new Promise(resolve => {
        if (!shouldAnimate) {
          resolve();
          return;
        }

        Animated.parallel(animations).start(({ finished }) => {
          if (finished) {
            resolve();
          }
        });
      });
    },
    [shouldAnimate]
  );

  const animateSequence = useCallback(
    (animations: Animated.CompositeAnimation[]): Promise<void> => {
      return new Promise(resolve => {
        if (!shouldAnimate) {
          resolve();
          return;
        }

        Animated.sequence(animations).start(({ finished }) => {
          if (finished) {
            resolve();
          }
        });
      });
    },
    [shouldAnimate]
  );

  const animateSpring = useCallback(
    (
      animatedValue: Animated.Value,
      toValue: number,
      config: {
        tension?: number;
        friction?: number;
        useNativeDriver?: boolean;
      } = {}
    ): Promise<void> => {
      return new Promise(resolve => {
        if (!shouldAnimate) {
          animatedValue.setValue(toValue);
          resolve();
          return;
        }

        const { tension = 100, friction = 8, useNativeDriver = true } = config;

        Animated.spring(animatedValue, {
          toValue,
          tension,
          friction,
          useNativeDriver,
        }).start(({ finished }) => {
          if (finished) {
            resolve();
          }
        });
      });
    },
    [shouldAnimate]
  );

  const animateLoop = useCallback(
    (
      animatedValue: Animated.Value,
      config: {
        duration?: number;
        easing?: (value: number) => number;
        iterations?: number;
        useNativeDriver?: boolean;
      } = {}
    ): Animated.CompositeAnimation => {
      const {
        duration = 300,
        easing = Easing.linear,
        iterations = -1,
        useNativeDriver = true,
      } = config;

      const scaledDuration = getAnimationDuration(duration);

      return Animated.loop(
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: scaledDuration,
          easing,
          useNativeDriver,
        }),
        { iterations }
      );
    },
    [getAnimationDuration]
  );

  return {
    createAnimatedValue,
    animate,
    animateParallel,
    animateSequence,
    animateSpring,
    animateLoop,
    shouldAnimate,
    getAnimationDuration,
    durations: {
      fast: 150,
      normal: 300,
      slow: 500,
    },
  };
};

/**
 * useCardAnimation hook for Yara Memory Game.
 *
 * Provides animated values and helpers for card flip and press animations.
 * Built on top of useAnimation, returns transforms and values for card front, back, and scale.
 *
 * @returns {object} Card animation API:
 *   - flipCard: Flip card front/back
 *   - scalePress: Animate card press in/out
 *   - frontTransform: Animated style for card front
 *   - backTransform: Animated style for card back
 *   - scaleTransform: Animated style for scaling
 *   - frontValue, backValue, scaleValue: Animated values
 */
export const useCardAnimation = () => {
  const animation = useAnimation();

  const frontValue = useRef(new Animated.Value(1)).current;
  const backValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  const flipCard = useCallback(
    (showFront: boolean): Promise<void> => {
      const flipDuration = animation.durations.normal;

      return animation.animateParallel([
        Animated.timing(frontValue, {
          toValue: showFront ? 1 : 0,
          duration: animation.getAnimationDuration(flipDuration),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(backValue, {
          toValue: showFront ? 0 : 1,
          duration: animation.getAnimationDuration(flipDuration),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]);
    },
    [animation, frontValue, backValue]
  );

  const scalePress = useCallback(
    (pressed: boolean): Promise<void> => {
      const targetValue = pressed ? 0.95 : 1;
      const duration = animation.durations.fast;

      return animation.animate(scaleValue, targetValue, {
        duration,
        easing: Easing.out(Easing.ease),
      });
    },
    [animation, scaleValue]
  );

  const frontTransform = useMemo(
    () => ({
      opacity: frontValue,
      transform: [
        {
          rotateY: frontValue.interpolate({
            inputRange: [0, 1],
            outputRange: ['-180deg', '0deg'],
          }),
        },
      ],
    }),
    [frontValue]
  );

  const backTransform = useMemo(
    () => ({
      opacity: backValue,
      transform: [
        {
          rotateY: backValue.interpolate({
            inputRange: [0, 1],
            outputRange: ['180deg', '0deg'],
          }),
        },
      ],
    }),
    [backValue]
  );

  const scaleTransform = useMemo(
    () => ({
      transform: [{ scale: scaleValue }],
    }),
    [scaleValue]
  );

  return {
    flipCard,
    scalePress,
    frontTransform,
    backTransform,
    scaleTransform,
    frontValue,
    backValue,
    scaleValue,
  };
};
