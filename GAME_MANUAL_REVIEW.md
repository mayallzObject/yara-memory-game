# 📝 Manual Review & Playthrough Guide

This guide is for reviewers to manually test and confirm the intent, interactions, and expected behaviors of the Yara Memory Game. It covers all screens, settings, animations, timeouts, and state transitions as experienced during a full playthrough.

---

## 1. Launch & Initial State
- Open the app. You should see the difficulty selection screen.
- Select a difficulty (Easy, Medium, Hard). The game grid updates accordingly.

## 2. Game Screen Interactions
- The grid displays cards face down.
  - If the images match, both cards remain face up.
  - If not, both cards flip back after a 2-second timeout.

### Card States & Visual Feedback
- **Matched cards:**
  - Remain face up and are dimmed with lower opacity.
  - Have a subtle shadow to indicate they are matched.
  - The grid is not disabled, the player can continue flipping other cards immediately after a match.
- **Unmatched cards (during 2-second timeout):**
  - The two flipped cards are temporarily disabled and cannot be pressed.
  - All other cards are also disabled during this timeout.
  - Disabled cards appear slightly muted (lower opacity or overlay).
  - After the timeout, unmatched cards flip back and the grid is re-enabled.

## 3. Settings & Customization
- Tap the settings button (usually floating or in the header).
- Toggle animations on/off:
  - With animations off, card flips are instant (no transition).
 Toggle haptic feedback on/off:
   - With haptics on, device vibrates only when the reset button is pressed.
   - No haptic feedback is applied to card flips, matches, or errors.

## 4. Game Reset & Difficulty Change
- Tap the reset button:
  - The grid shuffles and all cards are face down.
  - Stats (moves, time) reset.
- Return to difficulty selection and choose a new level:
  - The grid updates to the new size and pair count.

## 5. Animations & Timeouts
- Card flip animations should be smooth and performant (unless disabled).
- Non-matching cards flip back after a 2-second delay.
- Win modal appears with a fade/scale animation.

## 7. Branding & Design
- Yara product images are used for card faces.
- UI is responsive and visually consistent across devices.
- All screens and modals are accessible and user-friendly.

---