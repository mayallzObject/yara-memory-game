
# Yara Coding Exercise – Memory Game

Professional React Native memory card matching game built with industry standards and clean architecture.

---

## 📚 Documentation Index

- [COMPONENTS.md](./COMPONENTS.md): UI component API & usage
- [HOOKS.md](./HOOKS.md): Custom hooks API & usage
- [CONTEXT.md](./CONTEXT.md): Context/state management patterns
- [THEME.md](./THEME.md): Theme and design token system
- [STYLEGUIDE.md](./STYLEGUIDE.md): Code style & formatting rules
- [GUIDE.md](./GUIDE.md): Onboarding, architecture, and best practices
- [API.md](./API.md): API reference for context, hooks, and utilities
- [GAME_MANUAL_REVIEW.md](./GAME_MANUAL_REVIEW.md): Manual playthrough & review checklist

---

## � Coding Exercise Requirements

This project implements the core requirements and extends them with additional features for a professional, reviewer-friendly codebase.


### Core Features (per exercise)

- Multiple difficulties: Easy (2x4), Medium (3x4), Hard (4x4)
- 2x4 grid layout (4 pairs, 8 cards) as base
- Card stack is shuffled for each new round
- Reset button to start a new game
- Tap to flip a card; card stays visible until another is tapped
- On 2nd card flip:
   - If match: both cards remain visible or are removed
   - If not: both cards flip back after 2 seconds
- No more than 2 cards visible at once (unless matched)
- Win condition: all pairs found

### Additional Features (project enhancements)

- **Win modal**: End-of-game feedback and replay option
- **Settings modal**: In-app settings for theme and preferences
- **Theme & token system**: Centralized, scalable design tokens (see THEME.md)

---


## 🛠️ Technology Stack

- React Native (0.81.4)
- Expo (~54.0.10)
- TypeScript (~5.9.2)
- Native StyleSheet & Animated API
- React Hooks for state management


## 🚦 Quick Start

```bash
git clone <repository-url>
cd yara-memory-game
npm install
npm start
# For platform-specific:
# npm run ios | npm run android | npm run web
```


---


## 🏗️ Project Structure

See `src/` for all code. Key folders:
- `components/` – UI components
- `screens/` – App screens
- `hooks/` – Custom hooks
- `context/` – State management
- `theme/` – Theme and design tokens
- `assets/` – Images and static files


## 🎨 Design & Code Standards

See `STYLEGUIDE.md` and `THEME.md` for design, code, and token usage standards.


---


## 📊 Performance

Optimized for 60fps animations, responsive layouts, and efficient re-renders.


## 🎮 Game Mechanics

See the coding exercise description above for core rules. This project implements all required logic and extends it with difficulty selection, animations, and win feedback.


---


## 🤝 Contributing

See `STYLEGUIDE.md` for code style, commit, and branch conventions. Run `npm run validate` before pushing.


## 🚀 Deployment

See Expo documentation for build and deployment instructions.


## 📚 Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/)


## 📄 License

This project is for demonstration purposes only. Contact author for usage rights.

---