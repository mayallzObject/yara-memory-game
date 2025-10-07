# 🪝 Custom Hooks Documentation

This document provides API and usage information for all major custom hooks in the Yara Memory Game project. It is designed for reviewers and developers to quickly understand, adopt, and extend the hook logic in a scalable, maintainable way.

---

## useAnimation
**File:** `src/hooks/useAnimation.ts`

Unified, theme-aware API for creating and controlling React Native Animated values. Respects global animation settings and theme durations.

**API:**
- `createAnimatedValue(initialValue?: number): Animated.Value`
- `animate(animatedValue, toValue, config?): Promise<void>`
- `animateParallel(animations: Animated.CompositeAnimation[]): Promise<void>`
- `animateSequence(animations: Animated.CompositeAnimation[]): Promise<void>`
- `animateSpring(animatedValue, toValue, config?): Promise<void>`
- `animateLoop(animation, config?): Animated.CompositeAnimation`
- `shouldAnimate: boolean`
- `getAnimationDuration(duration: number): number`
- `durations: { fast, normal, slow }`

**Example:**
```tsx
const animation = useAnimation();
const value = animation.createAnimatedValue(0);
await animation.animate(value, 1, { duration: 500 });
```

---

## useHaptics
**File:** `src/hooks/useHaptics.ts`

Cross-platform haptic feedback utilities, integrated with app settings. Exposes helpers for common game actions.

**API:**
- `triggerHaptic(type: HapticType): void`
- `accessibleHaptic(type: HapticType, fallbackMessage?): void`
- `cardFlip(): void`
- `cardMatch(): void`
- `cardMismatch(): void`
- `buttonPress(): void`
- `gameComplete(): void`
- `enabled: boolean`
- `intensity: string`
- `isSupported: boolean`

**Example:**
```ts
const { cardFlip, cardMatch } = useHaptics();
cardFlip();
```

---

## useInteractionLock
**File:** `src/hooks/useInteractionLock.ts`

Temporarily lock user interactions for a specified duration. Useful for debouncing or blocking input during animations.

**API:**
- `locked: boolean`
- `lock(): void`
- `cancel(): void`

**Example:**
```ts
const { locked, lock } = useInteractionLock(1500);
if (!locked) lock();
```

---

## useShadows
**File:** `src/hooks/useShadows.ts`

Generate cross-platform shadow styles based on theme, size, color, and pressed state.

**API:**
- `useShadows(size?: ShadowSize, color?: string, pressed?: boolean): object`

**Example:**
```ts
const shadowStyle = useShadows('lg', '#000', isPressed);
```

---

## useGameStats
**File:** `src/screens/hooks/useGameStats.ts`

Access current game statistics from context selectors.

**API:**
- `match: number` — Number of matched pairs
- `moves: number` — Number of moves made
- `difficulty: string` — Current game difficulty

**Example:**
```ts
const { match, moves, difficulty } = useGameStats();
```

---

## useThemedStyles
**File:** `src/theme/hooks/useThemedStyles.ts`

Generate memoized styles based on the current theme. Accepts a style factory function and returns computed styles.

**API:**
- `useThemedStyles(styleFactory: (theme) => T): T`

**Example:**
```ts
const styles = useThemedStyles(theme => ({
  container: { backgroundColor: theme.colors.background },
}));
```

---

## useTheme
**File:** `src/theme/hooks/useTheme.ts`

Access the current theme context. Throws if used outside a ThemeProvider.

**API:**
- `useTheme(): ThemeContextType`

**Example:**
```ts
const { theme } = useTheme();
```

---


## Internal/Single-use Hooks

Hooks that are tightly coupled to a single component or not intended for reuse are documented inline with their component or context. See JSDoc in source files for details.

### useCardFlipAnimation
**File:** `src/components/card/useCardFlipAnimation.ts`

Manages front and back flip animations for a memory card. Intended for use only within the Card component; not designed for general reuse.

**API:**
- `useCardFlipAnimation(isFlipped: boolean): { frontAnimatedValue, backAnimatedValue, scaleValue }`

**Example:**
```ts
const { frontAnimatedValue, backAnimatedValue } = useCardFlipAnimation(isFlipped);
```

---

For more details, see individual hook files and JSDoc comments.
