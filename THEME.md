# 🎨 Theme & Design Tokens Guide

This document explains the comprehensive theming system used in the Yara Memory Game project, including how to use theme tokens for consistent, scalable UI design. It also provides practical examples, such as the Header component, to illustrate best practices.

---

## Theme System Overview

- The app uses a centralized theme context (`ThemeProvider`) to provide colors, spacing, typography, shadows, and other design tokens to all components.
- Theme values are defined in `src/theme/` and accessed via custom hooks (e.g., `useTheme`, `useThemedStyles`).
- All major UI components consume theme tokens for styling, ensuring consistency and easy customization.

---

## Theme Tokens Structure

Tokens are organized by category:

- **Colors:** `theme.colors` (primary, background, surface, onPrimary, etc.)
- **Spacing:** `theme.spacing` (xs, sm, md, lg, xl)
- **Typography:** `theme.typography` (fontFamilies, fontSizes, fontWeights)
- **Radius:** `theme.radius` (sm, md, lg)
- **Shadows:** `theme.shadows` (xs, sm, md, lg)

Example (from `src/theme/themes.ts`):

```ts
export const lightTheme = {
  colors: {
    primary: '#0057B8',
    background: '#FFFFFF',
    surface: '#F5F7FA',
    onPrimary: '#FFFFFF',
    // ...
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 4,
    md: 8,
    lg: 16,
  },
  // ...
};
```

---

## Using Theme in Components

- Use the `useTheme` or `useThemedStyles` hook to access the current theme.
- Always use tokens for colors, spacing, radius, and typography—never hardcode values.
- Example: Header component (`src/components/header/Header.tsx`):

```tsx
import { useThemedStyles } from '@/theme';
import { createHeaderTokens } from './Header.tokens';

export const Header = ({ title, subtitle, size = 'md', center = true, ...props }) => {
  // Get themed styles using the token function and current theme
  const styles = useThemedStyles(createHeaderTokens);

  return (
    <View {...props}>
      {title && <Text style={styles.sizes[size].title}>{title}</Text>}
      {subtitle && <Text style={styles.sizes[size].subtitle}>{subtitle}</Text>}
    </View>
  );
};
```

---

## Best Practices

- **Never hardcode** colors, spacing, or font values—always use tokens.
- Use `useThemedStyles` for memoized, theme-aware styles.
- Reference tokens in all custom components and screens.
- Update tokens in `src/theme/` to change the look and feel app-wide.
- Document new tokens and their intended use in code and in this file.

---

## Extending the Theme

- Add new tokens to `themes.ts` and update the `Theme` type in `src/theme/types.ts`.
- Use the same naming conventions and structure for consistency.
- Document new tokens and their intended use in this file.

---

## Resources

- See `src/theme/` for all token definitions and theme logic.
- See `COMPONENTS.md` for how each component uses tokens.
- See `useThemedStyles` and `useTheme` hooks for best practices.
