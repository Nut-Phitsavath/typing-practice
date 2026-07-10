# Vocab Mode Design

**Date:** 2026-07-05
**Status:** Approved

## Overview

A new `vocab` typing mode where users practice spelling words while seeing each word's meaning displayed above the typing area. Combines spelling reinforcement with vocabulary learning. Built-in word list plus user-managed custom words stored in localStorage.

## Mode Integration

- New `vocab` tab added to the drill group in the mode toolbar (after `right`, before the trailing separator)
- Value buttons: 10 / 15 / 20 words (same range as `left`/`right`)
- `modeLastValue` default: 10
- `vocab` is NOT added to `HAND_MODES`; it gets its own branch in `startRound` that calls `selectVocabWords(value)`

## Word List & Storage

**Built-in list:** `const VOCAB_LIST` in `script.js` — array of `{word, meaning}` objects, ~50 entries covering useful/commonly-misspelled English words.

**Custom words:** Stored in `localStorage` key `vocabCustom` as a JSON array of `{word, meaning}`. Merged with `VOCAB_LIST` at round start via `getVocabList()` which returns `[...VOCAB_LIST, ...custom]`.

**Selection:** `selectVocabWords(count)` picks N entries from the combined list. Respects adaptive weights when adaptive mode is on (weights keyed by `entry.word`, same as existing word weights).

## Typing UI

During a vocab round, `#typing-header` is repurposed:
- Timer display (`#timer-display`) is hidden
- Live WPM (`#live-wpm`) is hidden  
- A new `#vocab-meaning` element shows the current word's meaning as a single line of muted text
- `#vocab-meaning` updates each time `setCurrentWord()` is called
- `startRound` toggles visibility: vocab round → hide timer + live-wpm, show `#vocab-meaning`; all other rounds → show timer + live-wpm, hide `#vocab-meaning`
- Font: same as `#live-wpm` (0.88rem, `--text-soft`, no glow)
- Prefix: `"meaning: "` in `--text-dim`, followed by the definition in `--text-soft`

Word display, caret, keyboard diagram, and input handling are identical to existing modes.

## Custom Word Management

A `+ vocab` text button is added to the `.results-actions` row on the results screen (alongside "again" and "change mode").

Clicking it toggles an inline panel (`#vocab-panel`) below the results actions:

```
one entry per line:  word: meaning
┌──────────────────────────────────────┐
│ ephemeral: lasting a short time      │
│ lucid: clearly expressed             │
│                                      │
└──────────────────────────────────────┘
[ save ]  [ cancel ]
```

**Panel behavior:**
- Opens pre-filled with the current `vocabCustom` list (one entry per line)
- On save: parse each line by first `:`, trim both sides, discard blank/malformed lines, write to `localStorage`, close panel
- On cancel: close panel, no changes
- Panel is hidden by default (`display: none`), shown via `.visible` class toggle

## Results & Adaptive Weights

- Results screen is identical to other modes (WPM, accuracy, consistency)
- Weak words section heading: `"weak vocab"` (added to the `headings` map in `endRound`)
- Adaptive weight updates use the same `updateWeights()` path as `words` mode, keyed by word string

## Files Changed

- `index.html` — add `vocab` tab, value buttons, `#vocab-meaning` element, `#vocab-panel` HTML
- `style.css` — style `#vocab-meaning`, `#vocab-panel`, `#vocab-panel-btn`
- `script.js` — `VOCAB_LIST`, `getVocabList()`, `selectVocabWords()`, branch in `startRound`, `setCurrentWord` update, panel open/save/cancel handlers, results heading
