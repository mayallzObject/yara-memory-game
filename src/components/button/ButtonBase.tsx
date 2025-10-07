import React, { forwardRef, memo, useCallback, useRef } from 'react';
import type { ComponentRef } from 'react';
import { Animated, Pressable } from 'react-native';
import type { GestureResponderEvent, PressableProps } from 'react-native';

import { useAnimation } from '@/hooks/useAnimation';
import { safeRun } from '@/utils/safeRun';

import type { ButtonBaseProps } from './Button.types';

export const ButtonBase = memo(
  forwardRef<ComponentRef<typeof Pressable>, ButtonBaseProps & PressableProps>(
    (
      {
        children,
        disabled,
        onPress,
        style,
        hapticType = 'light',
        animationDuration = 150,
        ...props
      },
      ref
    ) => {
      const { animate, createAnimatedValue } = useAnimation();

      const scaleValue = useRef(createAnimatedValue(1)).current;

      const handlePressIn = useCallback(() => {
        safeRun(() => {
          animate(scaleValue, 0.95, {
            duration: animationDuration,
            useNativeDriver: true,
          });
        }, 'ButtonPressIn')();
      }, [animate, scaleValue, animationDuration]);

      const handlePressOut = useCallback(() => {
        safeRun(() => {
          animate(scaleValue, 1, {
            duration: animationDuration,
            useNativeDriver: true,
          });
        }, 'ButtonPressOut')();
      }, [animate, scaleValue, animationDuration]);

      const handlePress = useCallback(
        (event: GestureResponderEvent) => {
          if (!disabled && onPress) {
            safeRun(() => onPress(event), 'ButtonOnPress')();
          }
        },
        [disabled, onPress]
      );

      return (
        <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
          <Pressable
            ref={ref}
            disabled={disabled}
            onPress={handlePress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={style}
            {...props}
          >
            {children}
          </Pressable>
        </Animated.View>
      );
    }
  )
);
ButtonBase.displayName = 'ButtonBase';
