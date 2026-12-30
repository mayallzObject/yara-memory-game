# 🎨 Code Style Guide

This style guide defines code conventions, formatting, and best practices for the Yara Memory Game project. It ensures consistency, readability, and maintainability for all contributors.

---

## General Principles

- Use TypeScript strict mode.
- Prefer arrow functions for components and callbacks.
- Use single quotes for strings.
- Limit lines to 100 characters.
- Use trailing commas for multi-line objects and arrays.
- Prefer const over let/var.
- Use explicit types for props and state.
- Avoid default exports; use named exports only.
- Document all public APIs and components with JSDoc.

---

## Imports

- Group imports: external, then internal, then styles.
- Alphabetize within groups.
- Use barrel files (`index.ts`) for folder exports.
- Remove unused imports with ESLint (`npm run lint -- --fix`).

---

## Components

- Declare components as arrow functions.
- Assign `displayName` for debugging.
- Type props directly (do not use `React.FC`).
- Use implicit return for simple components.
- Use explicit return for multi-line logic.
- Place each component in its own file.

---

## Props & Types

- Define props and types in `types.ts` files.
- Use clear, descriptive names for props and types.
- Document props with JSDoc.

---

## Barrel Exports

- Use `index.ts` for each folder to export public APIs.
- Only export what is needed for external use.

---

## File Structure & Separation of Concerns

- Organize files by feature and responsibility.
- Separate styles/tokens, types, logic, and components.
- Keep context, reducers, and selectors in dedicated folders.

---

## Linting & Formatting

- Use ESLint and Prettier for code quality.
- Run `npm run lint` and `npm run format` before committing.
- Fix all warnings and errors before merging.

---

## JSDoc & Documentation

- Add JSDoc to all exported functions, components, and types.
- Keep documentation up-to-date with code changes.

---

## Example

```tsx
// src/components/button/Button.tsx
/**
 * Button component for submitting forms.
 * @param {ButtonProps} props
 */
export const Button = ({ label, onPress }: ButtonProps) => (
  <Pressable onPress={onPress}>
    <Text>{label}</Text>
  </Pressable>
);
Button.displayName = 'Button';
```
