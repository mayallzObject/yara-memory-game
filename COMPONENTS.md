# 📦 Components Documentation

This document provides detailed API and usage information for all major components in the Yara Memory Game project. It follows 2025 React Native industry standards for lead-level codebases.

---

## Button

**File:** `src/components/button/Button.tsx`

- Highly customizable, accessible button component that extends all React Native [Pressable](https://reactnative.dev/docs/pressable) props.
- Supports variants (`primary`, `secondary`, `tertiary`, `danger`, `outlined`), sizes (`xs`, `sm`, `md`, `lg`), loading state, icons, haptics, and full accessibility.
- Uses theme tokens and animation for best-in-class UX.

**Custom Props (in addition to all Pressable props):**

- `label`: Text label
- `variant`: Button style variant
- `size`: Button size
- `loading`: Show loading spinner
- `disabled`: Disable button
- `iconOnly`: Icon-only button
- `hapticType`: Haptic feedback type
- `animationDuration`: Animation speed
- `fullWidth`: Stretch to container width

**Example:**

```tsx
<Button
  label="Submit"
  variant="primary"
  size="lg"
  onPress={handleSubmit}
  loading={isSubmitting}
  disabled={isDisabled}
  iconOnly={false}
  hapticType="light"
  animationDuration={150}
  fullWidth
  accessibilityLabel="Submit form"
  testID="submit-btn"
/>
```

**Theming & Tokens:**

- Button uses theme tokens for color, spacing, border radius, and animation.
- See `src/components/button/Button.tokens.ts` and `src/theme/` for details.

**Example token usage:**

```ts
// src/components/button/Button.tokens.ts
export const createButtonTokens = theme => ({
  primary: {
    backgroundColor: theme.colors.primary,
    textColor: theme.colors.onPrimary,
    borderRadius: theme.radius.md,
    // ...
  },
  // ...
});
```

---

## Card

**File:** `src/components/card/Card.tsx`

- Animated, theme-aware memory card component.
- Handles flip animation, matched state, accessibility, and image rendering.
- Uses `useCardFlipAnimation` and theme tokens for responsive design.

-**Props:**

- `card`: Card data object (flipped, matched, image, etc.)
- `onPress`: Flip handler
- `size`: Card size (e.g., 'medium', 'large')
- `disabled`: Disable interaction
- `testID`: For testing
- `backImage`: Image for the back of the card

**Example:**

```tsx
<Card
  card={card}
  onPress={() => flipCard(card.id)}
  size="medium"
  backImage={TILE_IMAGES.prideLogo}
  disabled={isDisabled}
  testID="card-1"
/>
```

**Theming & Tokens:**

- Card uses theme tokens for color, border radius, and animation.
- See `src/components/card/Card.tokens.ts` and `src/theme/` for details.

**Example token usage:**

```ts
// src/components/card/Card.tokens.ts
export const createCardTokens = theme => ({
  cardFront: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    // ...
  },
  cardBack: {
    backgroundColor: theme.colors.primary,
    // ...
  },
  // ...
});
```

---

## Grid

**File:** `src/components/grid/Grid.tsx`

- Responsive grid layout for cards or other items.
- Accepts rows, columns, and children, and uses theme tokens for spacing and layout.

**Props:**

- `columns`: Number of columns
- `rows`: Number of rows
- `children`: Grid items
- `style`: Custom styles

**Example:**

```tsx
<Grid columns={4} rows={4} style={customStyle}>
  {cards.map(card => (
    <Card key={card.id} card={card} />
  ))}
</Grid>
```

**Theming & Tokens:**

- Grid uses theme tokens for spacing, layout, and responsiveness.
- See `src/components/grid/Grid.tokens.ts` and `src/theme/` for details.

---

## Header

**File:** `src/components/header/Header.tsx`

- Scalable, theme-driven header component.
- Supports title, subtitle, and size variants. Uses theme tokens for typography and spacing.

**Props:**

- `title`: Main header text
- `subtitle`: Subheader text
- `size`: Header size (`sm`, `md`, `lg`)
- `center`: Center text

**Example:**

```tsx
<Header title="Yara Memory Game" size="md" center />
```

**Theming & Tokens:**

- Header uses theme tokens for typography, spacing, and layout.
- See `src/components/header/Header.tokens.ts` and `src/theme/` for details.

---

## DifficultySelector

**File:** `src/components/difficultySelector/DifficultySelector.tsx`

- Accessible difficulty selection component.
- Renders buttons for each difficulty level and handles selection state.
- Uses theme tokens and header component.

**Props:**

- `onSelect`: Difficulty select handler
- `selected`: Currently selected difficulty
- `disabled`: Disable selection

**Example:**

```tsx
<DifficultySelector onSelect={setDifficulty} selected={difficulty} disabled={isDisabled} />
```

**Theming & Tokens:**

- DifficultySelector uses theme tokens for button styles, spacing, and layout.
- See `src/components/difficultySelector/DifficultySelector.tokens.ts` and `src/theme/` for details.

---

## WinModal

**File:** `src/components/winModal/WinModal.tsx`

- Modal shown when the game is won. Displays stats, victory message, and action buttons.
- Uses theme tokens for styling.

**Props:**

- None (uses context selectors)

**Example:**

```tsx
<WinModal />
```

**Theming & Tokens:**

- WinModal uses theme tokens for color, spacing, and layout.
- See `src/components/winModal/WinModal.styles.ts` and `src/theme/` for details.

---

## SettingsModal & FloatingSettingsButton

**Files:**

- `src/components/settingsModal/SettingsModal.tsx`
- `src/components/settingsModal/FloatingSettingsButton.tsx`

- Modal for game settings (theme, haptics, animations, etc.).
- Floating button to open the settings modal. Uses theme tokens for styling and accessibility.

**SettingsModal Props:**

- `visible`: Show/hide modal
- `onClose`: Close handler
- `testID`: For testing

**FloatingSettingsButton Props:**

- `onPress`: Callback to open the settings modal
- `testID`: For testing

**Example:**

```tsx
<FloatingSettingsButton onPress={openSettings} testID="settings-btn" />
<SettingsModal visible={isOpen} onClose={closeModal} testID="settings-modal" />
```

**Theming & Tokens:**

- SettingsModal and FloatingSettingsButton use theme tokens for color, size, and positioning.
- See `src/components/settingsModal/settingsModal.tokens.ts` and `src/theme/` for details.

---

## Switch (ThemedSwitch)

**File:** `src/components/switch/ThemedSwitch.tsx`

- Accessible, theme-aware switch component for toggling settings.
- Uses theme tokens for color, size, and layout.

**Props:**

- `value`: Switch state
- `onValueChange`: Change handler
- `size`: Switch size
- `disabled`: Disable switch

**Example:**

```tsx
<ThemedSwitch value={enabled} onValueChange={toggle} size="small" disabled={false} />
```

**Theming & Tokens:**

- ThemedSwitch uses theme tokens for color, size, and layout.
- See `src/components/switch/` and `src/theme/` for details.

---

## ButtonLoader

**File:** `src/components/button/ButtonLoader.tsx`

- Loader spinner for button loading state.
- Uses theme tokens for color and size.

**Props:**

- `size`: Loader size

**Example:**

```tsx
<ButtonLoader size={24} />
```

---

## Token System

All components use a scalable token system for colors, spacing, typography, shadows, and border radius. See `src/theme/` for details.

---

## Accessibility

- All interactive components have proper roles, labels, and states.
- Keyboard and screen reader support is built-in.

---

## Testing

- All components support `testID` for automated testing.
- Use Jest and React Native Testing Library for unit and integration tests.

---

For more details, see individual component files and JSDoc comments.
