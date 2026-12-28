# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Pure static typing practice webapp — no build step, no framework, no dependencies; fonts are self-hosted in `fonts/`. Deploy by pushing to GitHub Pages. Open `index.html` directly in a browser to develop.

**Files:**
- `index.html` — markup and DOM structure
- `style.css` — Olivetti-style enamel typewriter on dark wood, lit from the upper left. Red is only for mistakes. Desk texture and its credit are in `img/`
- `script.js` — all app logic (`'use strict'`, no modules)
- `progress.js` — saved progress and text helpers, no DOM
- `sentences.js` — text for sentences mode, and `QUOTES` with their authors, shown above the text while a quote is typed. Quotes are out of copyright and checked against the book; only characters that have a key in `KEYBOARD_ROWS`

## Running Locally

```
# Any static file server works. Quickest options:
npx serve .
python -m http.server 8080
# Or just open index.html directly in a browser
```

No build, no install, no lint step. Tests for `progress.js`: `node --test progress.test.js`.

## Architecture

### Screen
- `#carriage` (paper, bail, platen) moves left as a line fills and snaps back on a new line, with the bell. `#machine` holds the mode dial, length buttons, levers, typebars and keys.
- `body[data-screen]` is `typing`, `results` or `writing`, set by `showScreen()`. The report is typed on the same paper. Progress, own text and vocab are native `<dialog>`s.
- The eleven `.tab-btn`s sit around the dial, five each side and one below. Their order sets the pointer angle in `highlightLastMode()`.
- At 600px and below the keys, dial and typebars are hidden: the phone's own keyboard takes their place.

### Rounds
- Modes: `words`, `time`, `sentences`, `own`, `blank`, `lesson`, `chars`, `left`, `right`, `vocab`, `figures`. `HAND_MODES` are the drills weighted by key instead of by word. Every mode except `time` ends on its last word.
- `again` repeats the words missed or slow in the last round (`practiseAgain()`). It is not on the dial, saved as the last mode or logged; `state.back` is the round to return to.
- `state` is replaced by `startRound()`. The clock starts on the first key (`beginClock()`), and the timer reads the real clock instead of counting ticks.
- A mistake shows the typed letter in red over the expected one (`data-typed` on `.char`). A word left with a mistake also gets a red underline (`.word.wrong`).
- On a computer, `handleInput()` drops text longer than the keys pressed since the last input: macOS suggestions can insert a word nobody typed. Phones (`pointer: coarse`) may enter whole words.

### Lessons and key speeds
- `keyStats` holds strokes, time and misses per letter, number and symbol (`isTimed()`; capitals are left out, their time is mostly shift). `rankKeys()` scores letters against this typist's average letter, and the rest against the rest; `weakestKeys()` gives three once ten keys are known. Before that, lessons use `STARTER_KEYS`.
- `figureWith(key)` makes a price, time or quoted name that uses a key. Every key in `FIGURE_ROWS` needs an entry in `FIGURES`, or it loops forever; a test covers this.
- A round's strokes stay in `state.strokes` until `endRound()`, so a lesson can be compared with the saved average first.

### Race and blank page
- `moveRival()` puts a pointer where the best saved speed for the same mode and length would be by now. `state.rival` is that speed, or null on a first try.
- `blank` is not a round: `openBlank()` shows a textarea on the paper, saved in localStorage `blankPage`. Printing shows only `#print-sheet`.

### Caret
`placeCaret()` uses layout offsets, not `getBoundingClientRect()`, because the carriage and lines may be mid-animation. `.word` must stay `position: relative` or letter offsets are counted twice.

### Saved data
- localStorage `typingPractice`: settings, last mode and lengths, adaptive weights, key speeds, place in the own text, last 200 rounds. Always read through `cleanSaved()`. `vocabCustom` holds the visitor's own vocab, `ownText` their pasted text (cleaned by `prepareText()`, Latin letters only).
- `saved.day` is the last day typed on: its date, seconds and days in a row. Only finished rounds count.
- Progress can be saved to a file and loaded back (`makeBackup()`, `readBackup()`). Loading replaces rounds, key speeds and settings, plus own text and vocab if the file has them, then reloads the page. The blank page is not in it.
- Weights run from 1 to 10. Words not met in a round fade (`fadeWeights`), otherwise saved weights would all reach the cap.

### WPM
Net WPM counts only fully correct words plus a correct partial word, the same as Monkeytype. The math is in `countChars()` and `tallyChars()`.

### Sound
Web Audio only, no files: `playKey()` and `playReturn()`.
