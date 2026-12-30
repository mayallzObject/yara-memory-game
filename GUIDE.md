# 🛠️ Yara Memory Game: Project Guide

This guide covers best practices, onboarding, code style, architecture, and conventions for the Yara Memory Game project. It follows 2025 React Native industry standards for lead-level codebases.

---

## Table of Contents

- [Onboarding](#onboarding)
- [Export/Import Best Practices](#exportimport-best-practices)
- [Import Ordering](#import-ordering)
- [Component Declaration & displayName](#component-declaration--displayname)
- [Arrow Function Returns](#arrow-function-returns)
- [Props Usage](#props-usage)
- [Barrel Exports](#barrel-exports)
- [Separation of Concerns & File Structure](#separation-of-concerns--file-structure)
- [Game Logic: Reducers & Context](#game-logic-reducers--context)

---

## Onboarding

1. Clone the repo and install dependencies.
2. Read the architecture and design system sections.
3. Follow code style and commit conventions.
4. Run `npm run validate` before pushing.
5. Open pull requests for all changes.
6. Ask questions in code review or via issues.

---

## Export/Import Best Practices

- Use named exports for all components, hooks, and utilities.
- Use barrel files (`index.ts`) for each folder to simplify imports.
- Example:
  ```ts
  // src/components/button/index.ts
  export { Button } from './Button';
  export type { ButtonProps } from './Button.types';
  ```
- Import from barrels:
  ```ts
  import { Button } from '@/components/button';
  ```

---

## Import Ordering

- Always import React and React types first:
  ```ts
  import React from 'react';
  import type { ReactNode } from 'react';
  ```
- Group imports in this order:
  1. **External libraries** (e.g., 'react', 'react-native', third-party packages)
  2. **Internal modules** using `@` aliases (e.g., `@/components`, `@/hooks`)
  3. **Relative imports** (`./`, `../`)
- Alphabetize within each group.
- Use ESLint’s `sort-imports` rule if available.

---

## Component Declaration & displayName

- Use arrow functions for components.
- Assign `displayName` for debugging and DevTools.
- Example:
  ```tsx
  export const Button = (props: ButtonProps) => { ... };
  Button.displayName = 'Button';
  ```

---

## Arrow Function Returns

- Omit `return` for concise arrow functions with implicit return.
- Use explicit `return` for multi-line logic.

---

## Props Usage

- Type props directly: `props: Props`
- Do not use `React.FC` (avoids children ambiguity and better type safety).
- Example:
  ```tsx
  type ButtonProps = { label: string; onPress: () => void; };
  export const Button = ({ label, onPress }: ButtonProps) => { ... };
  ```

---

## Barrel Exports

- Use `index.ts` in each folder for exports.
- Only export public APIs/components.
- Avoid default exports; use named exports for tree-shaking and clarity.

---

## Separation of Concerns & File Structure

- Each component in its own file.
- Styles/tokens in separate files.
- Types/interfaces in `types.ts`.
- Context, reducers, and selectors in dedicated folders/files.
- Example structure:
  ```
  src/
    components/
      button/
        Button.tsx
        Button.tokens.ts
        Button.types.ts
        index.ts
    context/
      game/
        GameContext.tsx
        GameContextReducer.ts
        GameContextSelectors.ts
        index.ts
  ```

---

## Game Logic: Reducers & Context

- All game logic (state, actions, transitions) lives in context and reducers.
- UI components only dispatch actions and read state via selectors.
- No game logic in UI components.

---

## Example: Declaring and Exporting a Component

```tsx
// src/components/button/Button.tsx
type ButtonProps = { label: string; onPress: () => void };
export const Button = ({ label, onPress }: ButtonProps) => (
  <Pressable onPress={onPress}>
    <Text>{label}</Text>
  </Pressable>
);
Button.displayName = 'Button';

// src/components/button/index.ts
export { Button } from './Button';
export type { ButtonProps } from './Button.types';
```
