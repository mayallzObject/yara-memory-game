# 🎮 Yara Memory Game

> **Professional React Native memory card matching game built with industry standards**

A high-quality memory card game implementation using React Native, Expo, and TypeScript, following enterprise-level development practices and code quality standards.

---

## 📚 Documentation Index

- [COMPONENTS.md](./COMPONENTS.md): UI component API & usage
- [HOOKS.md](./HOOKS.md): Custom hooks API & usage
- [CONTEXT.md](./CONTEXT.md): Context/state management patterns
- [STYLEGUIDE.md](./STYLEGUIDE.md): Code style & formatting rules
- [GUIDE.md](./GUIDE.md): Onboarding, architecture, and best practices
- [API.md](./API.md): API reference for context, hooks, and utilities
- [GAME_MANUAL_REVIEW.md](./GAME_MANUAL_REVIEW.md): Manual playthrough & review checklist

---

## 📋 Project Overview

This is a memory card matching game where players tap cards to reveal images underneath and try to find matching pairs. Built as part of Yara's coding exercise with focus on clean architecture, performance, and maintainable code.

### 🎯 Core Features

- ✅ **2x4 Grid Layout** - Base difficulty with 8 cards (4 pairs)
- ✅ **Card Interaction** - Tap to flip, visual feedback
- ✅ **Match Detection** - Smart pairing algorithm
- ✅ **Auto-flip Logic** - Non-matching cards flip back after 2 seconds
- ✅ **Game Rules** - Maximum 2 cards flipped simultaneously
- ✅ **Win Condition** - Complete when all pairs are matched
- ✅ **Reset Functionality** - New game with shuffled cards

### 🚀 Enhanced Features

- 🎯 **Multiple Difficulties** - Easy (2x4), Medium (3x4), Hard (4x4)
- ✨ **Smooth Animations** - Professional card flip transitions
- 📱 **Responsive Design** - Works on all screen sizes
- 🎨 **Yara Branding** - Official fertilizer product images
- ⚡ **Performance Optimized** - 60fps animations, efficient re-renders

## 🛠️ Technology Stack

| Category      | Technology   | Version  |
| ------------- | ------------ | -------- |
| **Framework** | React Native | 0.81.4   |
| **Runtime**   | Expo         | ~54.0.10 |
| **Language**  | TypeScript   | ~5.9.2   |
| **Styling**   | StyleSheet   | Native   |
| **Animation** | Animated API | Native   |
| **State**     | React Hooks  | Native   |

## 🚦 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** or **yarn**
- **Expo CLI** (install globally: `npm install -g @expo/cli`)
- **iOS Simulator** or **Android Emulator** (optional)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd yara-memory-game
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm start
   ```

4. **Run on platform**
   ```bash
   npm run ios     # iOS Simulator
   npm run android # Android Emulator
   npm run web     # Web Browser
   ```

## 📱 Development Workflow

### Code Quality Commands

```bash
# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:fix
npm run lint:cache

# Formatting
npm run format
npm run format:check

# Full validation
npm run validate

# Clean & reset
npm run clean
npm run clean:cache
```

### Pre-commit Validation

Every commit automatically runs:

- ✅ TypeScript type checking
- ✅ ESLint code analysis
- ✅ Prettier code formatting
- ✅ Zero warnings policy

## 🏗️ Project Architecture

```
yara-memory-game/
├── 📁 src/
│   ├── 📁 components/     # Reusable UI components
│   ├── 📁 screens/        # Screen-level components
│   ├── 📁 hooks/          # Custom React hooks
│   ├── 📁 types/          # TypeScript definitions
│   ├── 📁 utils/          # Helper functions
│   ├── 📁 constants/      # App constants
│   └── 📁 assets/         # Images and static files
├── 📄 App.tsx            # Root component
├── 📄 tsconfig.json      # TypeScript configuration
├── 📄 .eslintrc.json     # ESLint rules
├── 📄 .prettierrc        # Prettier formatting
└── 📄 package.json       # Dependencies and scripts
```

## 🎨 Design System

### Component Standards

- **Functional components** with TypeScript
- **Custom hooks** for logic separation
- **StyleSheet** for performance
- **Responsive design** with Dimensions API
- **Accessibility** support built-in

### Code Style Standards

- **100-character** line limit
- **Single quotes** for strings
- **Trailing commas** for multi-line
- **Arrow functions** preferred
- **Type-first** development

## 🔧 Configuration Details

### TypeScript Configuration

- **Strict mode** enabled
- **Path aliases** (@/components, @/screens, etc.)
- **Unused code** detection
- **Import consistency** enforcement

### ESLint Rules

- **Zero warnings** policy
- **React/React Native** specific rules
- **TypeScript** best practices
- **Import/export** optimization
- **Code complexity** limits

### Prettier Formatting

- **Consistent** code style
- **Automatic** on save
- **Git integration** ready
- **Team alignment** ensured

## 📊 Performance Features

- ⚡ **Optimized renders** with React.memo
- 🎯 **Efficient animations** at 60fps
- 💾 **Memory management** for images
- 📱 **Responsive layouts** for all screens
- 🔄 **Smart re-renders** with dependency arrays

## 🎮 Game Mechanics

### Card Logic

1. **Initialization** - Cards shuffled randomly
2. **Flip Action** - Visual transition with state update
3. **Match Check** - Compare flipped cards after 2nd flip
4. **Match Success** - Cards remain visible, increment score
5. **Match Fail** - Auto-flip back after 2-second delay
6. **Win Condition** - All pairs matched successfully

### Difficulty Scaling

- **Easy**: 2×4 grid (8 cards, 4 images)
- **Medium**: 3×4 grid (12 cards, 6 images)
- **Hard**: 4×4 grid (16 cards, 8 images)

## 🧪 Quality Assurance

### Code Quality Metrics

- ✅ **100%** TypeScript coverage
- ✅ **Zero** ESLint warnings
- ✅ **Consistent** Prettier formatting
- ✅ **Type-safe** component props
- ✅ **Performance** optimized

### Testing Strategy

- **Unit tests** for game logic
- **Component tests** for UI behavior
- **Integration tests** for user flows
- **Performance tests** for animations
- **Cross-platform** compatibility

## 📝 Development Standards

### Commit Convention

```
feat: add card flip animation
fix: resolve match detection bug
docs: update README with setup
style: format with prettier
refactor: optimize game logic
test: add card component tests
```

### Branch Strategy

- `main` - Production ready
- `develop` - Integration branch
- `feature/*` - New features
- `fix/*` - Bug fixes

## 🚀 Deployment

### Build Process

```bash
# Development build
expo start

# Production build
expo build:android
expo build:ios

# Web deployment
expo build:web
```

### Environment Setup

- **Development** - Local Expo server
- **Staging** - Expo Published app
- **Production** - Store-ready builds

## 📚 Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Prettier Configuration](https://prettier.io/docs/en/configuration.html)

## 👨‍💻 Development Team

**Lead Developer**: Professional React Native implementation following industry standards and best practices.

## 🗂️ Project Management

Track progress and tasks on the [Kanban Board](your-kanban-board-url).

## 🚀 Quick Start

```bash
npm install
npm start
```

## 🤝 Contributing

- Follow code style and commit conventions
- Run `npm run validate` before pushing
- Open pull requests for all changes

## 📄 License

This project is for demonstration purposes only. Contact author for usage rights.

---