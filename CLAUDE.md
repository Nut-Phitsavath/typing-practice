# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Pure static typing practice webapp — no build step, no framework, no dependencies beyond a Google Font. Deploy by pushing to GitHub Pages. Open `index.html` directly in a browser to develop.

**Three files, that's it:**
- `index.html` — markup and DOM structure
- `style.css` — Aurora Borealis dark theme
- `script.js` — all app logic (`'use strict'`, no modules)

## Running Locally

```
# Any static file server works. Quickest options:
npx serve .
python -m http.server 8080
# Or just open index.html directly in a browser
```

No build, no install, no lint step. There are no tests.

## Architecture

### Layout (single-page, Monkeytype-style)
- `#config-bar` — always visible at top: mode tabs + value buttons + adaptive/sound toggles
- `#typing-state.zone` / `#results-state.zone` — mutually exclusive, toggled by `showScreen()`
- `#screen-typing` — inner div inside `#typing-state`, has `position: relative` for the floating caret

### Mode System
Five modes split into two groups:
- **English**: `words` (fixed word count), `time` (countdown timer)
- **Drill**: `chars` (bigram-weighted random chars), `left` / `right` (hand-specific chars)

`HAND_MODES = new Set(['chars','left','right'])` is used throughout to branch between word-based and char-based logic.

Each mode has preset value buttons plus a custom input. Clicking a tab (`[data-mode]`) only switches the visible `.value-set` — it does **not** start a round. Clicking a value button (`[data-mode][data-value]`) calls `startRound(mode, value)`.

### State
`state` is a plain object reset entirely at the start of each round via `startRound()`. The three weight objects (`weights`, `charWeights`, `bigramWeights`) are **module-scope** and persist across rounds — this is intentional, they are the adaptive memory.

### Adaptive Selection
- `selectWords(count)` — weighted random without replacement; uses `weights[word]` when `adaptiveEnabled`, otherwise uniform weight 1.
- `generateCharWords(count, alpha)` — bigram-based char word generator using `charWeights` / `bigramWeights`.
- After each round, `updateWeights()` / `updateCharWeights()` increases weights for slow/incorrect items (capped at 10) and decays weights for correct ones (floor 1).
- `isWeak` in `renderWords` checks `adaptiveEnabled &&` before reading weights — toggling adaptive off immediately clears purple highlights on the next render.

### Floating Caret
The caret (`#caret`) is `position: absolute` inside `#screen-typing` (which is `position: relative`). Position is computed via `getBoundingClientRect()` relative to `#screen-typing`, applied as `transform: translate(x, y)`.

**Critical invariant**: word changes use a synchronous double-reflow to teleport instantly (`transition: none` → `void el.offsetHeight` → set transform → `void el.offsetHeight` → restore transition). Rapid same-word moves use the CSS transition. The `_caretWordIndex` module variable tracks which word the caret is on to distinguish the two cases.

Blink is controlled by `.blinking` class (not inline styles). Removed on each keystroke (`pauseCaretBlink`), re-added after 1 s of idle via `_caretBlinkTimer`.

### WPM / Stats
- **WPM**: `(correctChars + spaces) / 5 / elapsedMinutes` — spaces are counted (one per completed word).
- **Consistency**: coefficient of variation of per-word WPMs → `(1 - stddev/mean) * 100`, clamped to 0–100.
- `wordStats` array accumulates `{ word, typed, timeMs }` per completed word; `endRound()` reads it for all stat calculations.

### Keyboard Diagram
Built entirely in JS (`buildKeyboard()`). Keys get `data-finger="0–7"` attributes styled with Aurora finger colors in CSS. `updateKeyHighlight(char)` adds/removes `.kb-active` to show the next required key.

### Sound
Web Audio API only — no audio files. `playKeyClick()` creates a short oscillator burst with `soundEnabled` guard. All synthesis is inline.
