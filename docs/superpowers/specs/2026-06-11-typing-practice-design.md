# Typing Practice Webapp — Design Spec
**Date:** 2026-06-11

---

## Overview

A static typing practice webapp hosted on GitHub Pages. No backend, no build step, no persistence between page loads. The core feature is adaptive word selection: words the user struggles with (slow or inaccurate) are weighted higher in subsequent rounds within the same session.

---

## Architecture

Three files:
- `index.html` — markup and structure
- `style.css` — minimal clean styling (dark theme)
- `script.js` — all app logic

No frameworks, no dependencies, no build step. Deployable by pushing to a `gh-pages` branch or enabling GitHub Pages on `main`.

---

## Word Bank

~300 most common English words embedded as a JS array in `script.js`. Words are short-to-medium length common vocabulary (e.g. "the", "people", "water", "travel", "simple").

---

## Mode Selector

Two mode types shown at the top of the page before a round starts:

**Words mode** — type a fixed set of words. Options: 10 / 25 / 50 words.

**Time mode** — type continuously for a fixed duration. Options: 30s / 60s / 120s. Words keep appearing until time runs out.

Clicking any option immediately starts the round.

---

## Typing Area

- Words displayed in a flowing wrapped line (not one-at-a-time).
- Current word is visually highlighted (underline or cursor indicator).
- Completed words are colored: green if typed correctly, red if any mistake was made.
- User types into a visually hidden `<input>` that stays focused throughout; the word display acts as the typing interface (Monkeytype-style).
- Pressing Space advances to the next word and records the result for the current word.
- Backspace within the current word is allowed; backspacing into a previous word is not.

---

## Weak Word Tracking

Each word gets a per-round record:

| Field | Description |
|---|---|
| `errors` | Number of incorrect keystrokes made on this word |
| `timeMs` | Milliseconds from first keystroke to Space |

After a round ends, the session computes:
- **Average time** across all words typed
- **Accuracy threshold**: any word with >0 errors is flagged
- **Speed threshold**: any word taking >1.5× the session average time is flagged

Words meeting either threshold are marked **weak** and assigned a higher selection weight (e.g. 3× normal). All other words retain weight 1×.

Word selection uses weighted random sampling from the full word bank each round.

---

## Results Screen

Shown immediately after a round ends (time runs out or all words are typed).

Displays:
- **WPM** — words per minute (standard: chars / 5 / minutes)
- **Accuracy %** — correct keystrokes / total keystrokes
- **Weak words** — list of words flagged this round with their error count and relative speed
- **Next Round** button — starts a new round in the same mode with weighted word selection

---

## Visual Style

- Dark background (`#1a1a1a` or similar)
- Monospace font (e.g. `JetBrains Mono` via Google Fonts, fallback to system monospace)
- Muted untyped text, white current word, green correct, red incorrect
- No animations, no distractions
- Mode buttons are plain text tabs/chips
- Responsive: works on desktop and mobile

---

## Out of Scope (this version)

- Persistence across page loads (localStorage)
- Sentence/paragraph mode
- Leaderboards or accounts
- Custom word lists
- Sound effects
