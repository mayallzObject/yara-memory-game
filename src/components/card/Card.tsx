import { TILE_IMAGES } from '../../../assets/images/tileImages';
import React, { useCallback, useMemo } from 'react';
import { Animated, TouchableOpacity, View, ViewStyle } from 'react-native';

import { useThemedStyles } from '@/theme';
import { useSettings } from '@/context';

import type { CardProps, DynamicContainerType } from './Card.types';
import { CARD_ANIMATION } from './constants';
import { createCardTokens } from './Card.tokens';
import { useCardFlipAnimation } from './useCardFlipAnimation';
import CardImage from './CardImage';
import {
  getAnimatedBackStyle,
  getAnimatedContainerStyle,
  getAnimatedFrontStyle,
  getCardAccessibilityLabel,
} from './Card.utils';

/**
 * Card component for Yara Memory Game.
 *
 * Animated, theme-aware memory card component.
 * Handles flip animation, matched state, accessibility, and image rendering.
 *
 * @param {object} props - Card props
 * @param {IGameCard} props.card - Card data object (flipped, matched, image, etc.)
 * @param {(id: string) => void} props.onPress - Flip handler. Keep it stable, or memo stops working
 * @param {string} [props.size] - Card size (e.g., 'medium', 'large')
 * @param {boolean} [props.disabled] - Disable interaction
 * @param {string} [props.testID] - For testing
 * @param {ImageSourcePropType} [props.backImage] - Image for the back of the card
 * @returns {JSX.Element} Animated, accessible card component
 */

export const CardComponent = ({
  card,
  onPress,
  size = 'medium',
  disabled = false,
  testID,
  backImage,
  ...props
}: CardProps) => {
  const { isFlipped, isMatched, image } = card;

  const isCardFlipped = isFlipped || isMatched;

  const tokens = useThemedStyles(createCardTokens);
  const { shouldAnimate } = useSettings();
  const { frontAnimatedValue, backAnimatedValue, scaleValue } = useCardFlipAnimation(isCardFlipped);

  const isInteractive = useMemo(() => {
    return !disabled && !isFlipped && !isMatched;
  }, [disabled, isFlipped, isMatched]);

  const handlePress = useCallback(() => {
    if (!isInteractive) {
      return;
    }
    onPress(card.id);
  }, [isInteractive, onPress, card.id]);

  const handlePressIn = useCallback(() => {
    if (!isInteractive) {
      return;
    }
    Animated.timing(scaleValue, {
      toValue: 0.95,
      duration: CARD_ANIMATION.PRESS_IN_DURATION,
      useNativeDriver: true,
    }).start();
  }, [isInteractive, scaleValue]);

  const handlePressOut = useCallback(() => {
    Animated.timing(scaleValue, {
      toValue: 1,
      duration: CARD_ANIMATION.PRESS_OUT_DURATION,
      useNativeDriver: true,
    }).start();
  }, [scaleValue]);

  const cardContainerStyle = useMemo(
    () => [tokens.cardContainer, tokens[`${size}Card`], isMatched && tokens.matchedCard],
    [tokens, size, isMatched]
  );

  const { frontStyle, backStyle, containerStyle } = useMemo<{
    frontStyle: DynamicContainerType;
    backStyle: DynamicContainerType;
    containerStyle: (false | DynamicContainerType)[];
  }>(() => {
    if (shouldAnimate) {
      return {
        containerStyle: getAnimatedContainerStyle(cardContainerStyle, scaleValue, isMatched),
        frontStyle: getAnimatedFrontStyle(tokens.cardFront, frontAnimatedValue),
        backStyle: getAnimatedBackStyle(tokens.cardBack, backAnimatedValue, disabled),
      };
    } else {
      return {
        frontStyle: tokens.cardFront,
        backStyle: {
          ...tokens.cardBack,
          opacity: disabled ? 0.75 : 1,
        },
        containerStyle: cardContainerStyle,
      };
    }
  }, [
    shouldAnimate,
    cardContainerStyle,
    scaleValue,
    isMatched,
    tokens,
    frontAnimatedValue,
    backAnimatedValue,
    disabled,
  ]);

  const DynamicCardContainer = useMemo(
    () => (shouldAnimate ? Animated.View : View),
    [shouldAnimate]
  );

  const accessibilityLabel = getCardAccessibilityLabel(isMatched, isFlipped);

  return (
    <DynamicCardContainer style={containerStyle as ViewStyle[]} {...props}>
      <TouchableOpacity
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={!isInteractive}
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{
          disabled: !isInteractive,
          selected: isFlipped,
        }}
        testID={testID}
        style={tokens.touchableArea}
      >
        <DynamicCardContainer style={backStyle as ViewStyle}>
          <View style={tokens.cardBackContent}>
            <CardImage source={TILE_IMAGES.prideLogo} style={tokens.cardBackImage} />
          </View>
        </DynamicCardContainer>

        {isCardFlipped && (
          <DynamicCardContainer style={frontStyle as ViewStyle}>
            <View style={tokens.cardBackContent}>
              <CardImage source={image} style={tokens.cardImage} />
            </View>
          </DynamicCardContainer>
        )}
      </TouchableOpacity>
    </DynamicCardContainer>
  );
};

/**
 * Custom comparison for React.memo to prevent unnecessary re-renders.
 *
 * IMPORTANT: If you add new props or card fields that affect rendering,
 * update this function to include them in the comparison.
 */
const areEqual = (prevProps: CardProps, nextProps: CardProps) => {
  const prevCard = prevProps.card;
  const nextCard = nextProps.card;
  return (
    prevCard.id === nextCard.id &&
    prevCard.isFlipped === nextCard.isFlipped &&
    prevCard.isMatched === nextCard.isMatched &&
    prevCard.image === nextCard.image &&
    prevCard.pairId === nextCard.pairId &&
    prevProps.onPress === nextProps.onPress &&
    prevProps.backImage === nextProps.backImage &&
    prevProps.size === nextProps.size &&
    prevProps.disabled === nextProps.disabled
  );
};

CardComponent.displayName = 'Card';
export const Card = React.memo(CardComponent, areEqual);
