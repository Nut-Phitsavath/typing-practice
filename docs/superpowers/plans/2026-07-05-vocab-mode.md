# Vocab Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a `vocab` typing mode that shows the current word's meaning above the typing area, drawing from a built-in list plus user-managed custom words in localStorage.

**Architecture:** Three-file static site (no build). `vocab` is a 6th mode tab. A module-level `_vocabMeanings[]` array stores meanings parallel to `state.words[]` for the active round. Custom words are stored in `localStorage` as JSON and merged with the built-in list at round start. No new files needed.

**Tech Stack:** Vanilla JS, HTML, CSS. No dependencies. Open `index.html` in a browser to verify each task.

## Global Constraints

- No build step — open `index.html` directly to test
- `vocab` is NOT added to `HAND_MODES`
- localStorage key for custom words: `vocabCustom`
- Value buttons for vocab: 10 / 15 / 20 (same as left/right)
- `modeLastValue.vocab` default: `10`
- Word data lives in `script.js` only — no extra files

---

### Task 1: HTML structure

**Files:**
- Modify: `index.html`

**Interfaces:**
- Produces: `data-mode="vocab"` tab btn, value-set, `#vocab-meaning` element, `#vocab-panel` div, `#vocab-panel-btn` button — all referenced by Tasks 2, 3, 4

- [ ] **Step 1: Add `vocab` tab to mode toolbar**

In `index.html`, the mode toolbar currently ends with the `hand-toggle` div then a `<span class="tab-sep">`. Insert `vocab` after `hand-toggle` and before that separator:

```html
        <div class="hand-toggle">
          <button class="tab-btn hand-left" data-mode="left">left</button>
          <button class="tab-btn hand-right" data-mode="right">right</button>
        </div>
        <button class="tab-btn" data-mode="vocab">vocab</button>
        <span class="tab-sep"></span>
```

- [ ] **Step 2: Add vocab value-set**

Inside `#mode-value-area`, after the closing `</div>` of the `right` value-set, add:

```html
          <div class="value-set" data-mode="vocab">
            <button class="mode-btn" data-mode="vocab" data-value="10">10</button>
            <button class="mode-btn" data-mode="vocab" data-value="15">15</button>
            <button class="mode-btn" data-mode="vocab" data-value="20">20</button>
            <span class="mode-custom-wrap">
              <button class="mode-btn custom-trigger" data-mode="vocab">custom</button>
              <input class="custom-input" type="number" min="5" max="100" placeholder="n">
            </span>
          </div>
```

- [ ] **Step 3: Add `#vocab-meaning` to typing header**

`#typing-header` currently contains `#timer-display` and `#live-wpm`. Add a third child:

```html
          <div id="typing-header">
            <span id="timer-display"></span>
            <span id="live-wpm"></span>
            <p id="vocab-meaning"></p>
          </div>
```

- [ ] **Step 4: Add `+ vocab` button and panel to results screen**

The `.results-actions` div currently has only `#next-round-btn`. Replace it and add the panel below:

```html
        <div class="results-actions">
          <button id="next-round-btn">next round</button>
          <button id="vocab-panel-btn">+ vocab</button>
        </div>
        <div id="vocab-panel">
          <p class="vocab-panel-hint">one entry per line: &nbsp;<em>word: meaning</em></p>
          <textarea id="vocab-textarea" rows="8" placeholder="ephemeral: lasting a short time&#10;lucid: clearly expressed"></textarea>
          <div class="vocab-panel-actions">
            <button id="vocab-save-btn">save</button>
            <button id="vocab-cancel-btn">cancel</button>
          </div>
        </div>
```

- [ ] **Step 5: Verify HTML in browser**

Open `index.html`. Check:
- Toolbar shows `vocab` tab between the `right` pill and the value separator
- Clicking `vocab` tab shows 10 / 15 / 20 value buttons
- Results screen (complete any round to reach it) shows a `+ vocab` button
- No console errors

---

### Task 2: CSS styling

**Files:**
- Modify: `style.css`

**Interfaces:**
- Consumes: `#vocab-meaning`, `#vocab-panel`, `#vocab-panel-btn`, `.vocab-panel-hint`, `#vocab-textarea`, `.vocab-panel-actions`, `#vocab-save-btn`, `#vocab-cancel-btn` from Task 1
- Produces: visual styles — no other task depends on these

- [ ] **Step 1: Style `#vocab-meaning`**

Add after the `#live-wpm` rule (around line 336):

```css
#vocab-meaning {
  font-size: 0.9rem;
  color: var(--text-soft);
  letter-spacing: 0.04em;
  display: none;
  max-width: 60ch;
  line-height: 1.5;
}

#vocab-meaning.visible {
  display: block;
}

#vocab-meaning .vocab-label {
  color: var(--text-dim);
}
```

- [ ] **Step 2: Style `#vocab-panel-btn`**

Add after the existing `#next-round-btn, #change-mode-btn` rule block:

```css
#vocab-panel-btn {
  background: none;
  border: 1px solid var(--bg-tertiary);
  color: var(--text-dim);
  font-family: var(--font);
  font-size: 0.9rem;
  padding: 0.65rem 1.6rem;
  border-radius: 6px;
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: color 0.12s, border-color 0.12s;
}

#vocab-panel-btn:hover {
  color: var(--text-muted);
  border-color: var(--text-muted);
}
```

- [ ] **Step 3: Style `#vocab-panel`**

Add after the `#vocab-panel-btn` rules:

```css
#vocab-panel {
  display: none;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.25rem;
  max-width: 480px;
}

#vocab-panel.visible {
  display: flex;
}

.vocab-panel-hint {
  font-size: 0.82rem;
  color: var(--text-dim);
  letter-spacing: 0.04em;
}

.vocab-panel-hint em {
  color: var(--text-muted);
  font-style: normal;
}

#vocab-textarea {
  background: var(--bg-secondary);
  border: 1px solid var(--bg-tertiary);
  border-radius: 6px;
  color: var(--text-main);
  font-family: var(--font);
  font-size: 0.88rem;
  padding: 0.75rem;
  resize: vertical;
  outline: none;
  width: 100%;
  line-height: 1.6;
}

#vocab-textarea:focus {
  border-color: var(--text-muted);
}

.vocab-panel-actions {
  display: flex;
  gap: 0.5rem;
}

#vocab-save-btn,
#vocab-cancel-btn {
  background: none;
  border: 1px solid var(--bg-tertiary);
  color: var(--text-muted);
  font-family: var(--font);
  font-size: 0.88rem;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: color 0.12s, border-color 0.12s;
}

#vocab-save-btn:hover,
#vocab-cancel-btn:hover {
  color: var(--text-main);
  border-color: var(--text-muted);
}
```

- [ ] **Step 4: Verify styling**

Open `index.html`. Check:
- `vocab` tab renders at the same size and style as other tabs
- Results screen: `+ vocab` button matches the muted style of `next round`
- No console errors

---

### Task 3: Core JS — word list, mode integration, meaning display

**Files:**
- Modify: `script.js`

**Interfaces:**
- Consumes: `#vocab-meaning.visible` CSS class (Task 2), all HTML elements from Task 1
- Produces: `_vocabMeanings[]` module variable, `getVocabList()`, `selectVocabWords()` — consumed by Task 4

- [ ] **Step 1: Add `VOCAB_LIST` constant**

After the `HAND_MODES` declaration (around line 61), add:

```javascript
const VOCAB_LIST = [
  { word: 'ephemeral',   meaning: 'lasting for a very short time' },
  { word: 'lucid',       meaning: 'clearly expressed and easy to understand' },
  { word: 'ambiguous',   meaning: 'open to more than one interpretation' },
  { word: 'benevolent',  meaning: 'well-meaning and kindly' },
  { word: 'concise',     meaning: 'giving much information clearly in few words' },
  { word: 'diligent',    meaning: 'having or showing care and effort in work' },
  { word: 'eloquent',    meaning: 'fluent or persuasive in speaking or writing' },
  { word: 'furtive',     meaning: 'attempting to avoid notice or attention' },
  { word: 'gregarious',  meaning: 'fond of company; sociable' },
  { word: 'haphazard',   meaning: 'lacking any obvious principle of organization' },
  { word: 'impetuous',   meaning: 'acting quickly without thought or care' },
  { word: 'jubilant',    meaning: 'feeling or expressing great happiness' },
  { word: 'lethargic',   meaning: 'sluggish and apathetic; lacking energy' },
  { word: 'meticulous',  meaning: 'showing great attention to detail' },
  { word: 'nonchalant',  meaning: 'casually calm and relaxed' },
  { word: 'obstinate',   meaning: 'stubbornly refusing to change opinion' },
  { word: 'peculiar',    meaning: 'strange or odd; unusual' },
  { word: 'quandary',    meaning: 'a state of perplexity or uncertainty' },
  { word: 'resilient',   meaning: 'able to recover quickly from difficulties' },
  { word: 'scrutinize',  meaning: 'to examine or inspect closely and thoroughly' },
  { word: 'tenacious',   meaning: 'holding firmly to something; persistent' },
  { word: 'ubiquitous',  meaning: 'present or found everywhere' },
  { word: 'verbose',     meaning: 'using more words than needed' },
  { word: 'wistful',     meaning: 'having a feeling of vague longing' },
  { word: 'zealous',     meaning: 'having great enthusiasm for a cause' },
  { word: 'acquiesce',   meaning: 'accept something without protest' },
  { word: 'brevity',     meaning: 'concise and exact use of words' },
  { word: 'candid',      meaning: 'truthful and straightforward; frank' },
  { word: 'daunting',    meaning: 'seeming difficult to deal with in prospect' },
  { word: 'erratic',     meaning: 'not even or regular in pattern or movement' },
  { word: 'frugal',      meaning: 'sparing or economical; avoiding waste' },
  { word: 'gullible',    meaning: 'easily persuaded to believe something' },
  { word: 'hypocrite',   meaning: 'a person who claims virtues they do not have' },
  { word: 'incessant',   meaning: 'continuing without pause or interruption' },
  { word: 'jovial',      meaning: 'cheerful and friendly' },
  { word: 'languid',     meaning: 'having a disinclination for exertion; slow' },
  { word: 'mediocre',    meaning: 'of only moderate quality; not very good' },
  { word: 'naive',       meaning: 'lacking experience, wisdom, or judgment' },
  { word: 'ominous',     meaning: 'suggesting something bad is about to happen' },
  { word: 'pragmatic',   meaning: 'dealing with things sensibly and realistically' },
  { word: 'quirky',      meaning: 'characterized by peculiar or unexpected traits' },
  { word: 'reckless',    meaning: 'without thought or care for consequences' },
  { word: 'sincere',     meaning: 'free from pretense or deceit; genuine' },
  { word: 'tranquil',    meaning: 'free from disturbance; calm' },
  { word: 'unruly',      meaning: 'disorderly and difficult to control' },
  { word: 'vague',       meaning: 'of uncertain or indefinite meaning' },
  { word: 'whimsical',   meaning: 'playfully quaint or fanciful; unpredictable' },
  { word: 'yearning',    meaning: 'a feeling of intense longing for something' },
  { word: 'zeal',        meaning: 'great energy or enthusiasm for a cause' },
  { word: 'serendipity', meaning: 'finding something good without looking for it' },
];
```

- [ ] **Step 2: Add `getVocabList()` and `selectVocabWords()`**

Immediately after `VOCAB_LIST`, add:

```javascript
function getVocabList() {
  try {
    const custom = JSON.parse(localStorage.getItem('vocabCustom') || '[]');
    return [...VOCAB_LIST, ...custom];
  } catch {
    return [...VOCAB_LIST];
  }
}

function selectVocabWords(count) {
  const list = getVocabList();
  if (!adaptiveEnabled) {
    return [...list].sort(() => Math.random() - 0.5).slice(0, Math.min(count, list.length));
  }
  // weighted selection without replacement — recompute pool weight each pick
  const pool = [...list];
  const selected = [];
  const needed = Math.min(count, pool.length);
  for (let i = 0; i < needed; i++) {
    const total = pool.reduce((sum, e) => sum + (weights[e.word] || 1), 0);
    let r = Math.random() * total;
    for (let j = 0; j < pool.length; j++) {
      r -= (weights[pool[j].word] || 1);
      if (r <= 0) {
        selected.push(pool[j]);
        pool.splice(j, 1);
        break;
      }
    }
  }
  return selected;
}
```

- [ ] **Step 3: Add `_vocabMeanings` module variable**

Find the block of module-level `_` variables (around line 386):

```javascript
const MAX_EXTRA = 15;
let _caretWordIndex = -1;
let _caretBlinkTimer = null;
let _kbErrorTimer = null;
```

Add `_vocabMeanings` to this block:

```javascript
const MAX_EXTRA = 15;
let _caretWordIndex = -1;
let _caretBlinkTimer = null;
let _kbErrorTimer = null;
let _vocabMeanings = [];
```

- [ ] **Step 4: Update `modeLastValue`**

Find:
```javascript
const modeLastValue = { words: 25, time: 30, chars: 20, left: 10, right: 10 };
```

Replace with:
```javascript
const modeLastValue = { words: 25, time: 30, chars: 20, left: 10, right: 10, vocab: 10 };
```

- [ ] **Step 5: Update `startRound` to handle vocab**

Find the opening of `startRound`:

```javascript
function startRound(mode, value) {
  modeLastValue[mode] = value;
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
  }
  const now = performance.now();
  state = {
    mode,
    value,
    words: mode === 'chars' ? generateCharWords(value, ALPHABET)
      : mode === 'left'  ? generateCharWords(value, LEFT_HAND)
      : mode === 'right' ? generateCharWords(value, RIGHT_HAND)
      : selectWords(mode === 'words' ? value : Math.ceil(value / 60 * 300)),
```

Replace with:

```javascript
function startRound(mode, value) {
  modeLastValue[mode] = value;
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
  }

  // Resolve vocab words before state reset (meanings stored separately)
  _vocabMeanings = [];
  let vocabWords = [];
  if (mode === 'vocab') {
    const sel = selectVocabWords(value);
    vocabWords = sel.map(e => e.word);
    _vocabMeanings = sel.map(e => e.meaning);
  }

  const now = performance.now();
  state = {
    mode,
    value,
    words: mode === 'chars' ? generateCharWords(value, ALPHABET)
      : mode === 'left'  ? generateCharWords(value, LEFT_HAND)
      : mode === 'right' ? generateCharWords(value, RIGHT_HAND)
      : mode === 'vocab' ? vocabWords
      : selectWords(mode === 'words' ? value : Math.ceil(value / 60 * 300)),
```

- [ ] **Step 6: Show/hide `#vocab-meaning` in `startRound`**

Find, after `renderWords(); showScreen('screen-typing');` in `startRound`:

```javascript
  renderWords();
  showScreen('screen-typing');
  document.getElementById('typing-input').value = '';
  document.getElementById('live-wpm').textContent = '';
  if (mode === 'time') {
```

Add the vocab header toggle between `live-wpm` clear and the `if (mode === 'time')`:

```javascript
  renderWords();
  showScreen('screen-typing');
  document.getElementById('typing-input').value = '';
  document.getElementById('live-wpm').textContent = '';

  const meaningEl = document.getElementById('vocab-meaning');
  if (mode === 'vocab') {
    document.getElementById('timer-display').style.display = 'none';
    document.getElementById('live-wpm').style.display = 'none';
    meaningEl.classList.add('visible');
  } else {
    document.getElementById('timer-display').style.display = '';
    document.getElementById('live-wpm').style.display = '';
    meaningEl.classList.remove('visible');
  }

  if (mode === 'time') {
```

- [ ] **Step 7: Update `setCurrentWord` to swap the meaning**

Find:

```javascript
function setCurrentWord() {
  document.querySelectorAll('#words-display .word').forEach((el, i) => {
    el.classList.toggle('current', i === state.currentIndex);
  });
}
```

Replace with:

```javascript
function setCurrentWord() {
  document.querySelectorAll('#words-display .word').forEach((el, i) => {
    el.classList.toggle('current', i === state.currentIndex);
  });
  if (state.mode === 'vocab') {
    const meaning = _vocabMeanings[state.currentIndex] || '';
    document.getElementById('vocab-meaning').innerHTML =
      `<span class="vocab-label">meaning: </span>${meaning}`;
  }
}
```

- [ ] **Step 8: Update weak-words heading for vocab**

Find:

```javascript
  const headings = { chars: 'weak chars', left: 'weak chars (left hand)', right: 'weak chars (right hand)' };
```

Replace with:

```javascript
  const headings = { chars: 'weak chars', left: 'weak chars (left hand)', right: 'weak chars (right hand)', vocab: 'weak vocab' };
```

- [ ] **Step 9: Verify vocab mode end-to-end**

Open `index.html` in browser:
- Click `vocab` tab → value buttons 10 / 15 / 20 appear
- Click `10` → typing screen shows, meaning appears above words: `meaning: [definition]`
- Type the current word + space → meaning updates to the next word's definition
- Complete all 10 words → results screen with "weak vocab" heading
- Switch back to `words` mode → timer and live-wpm are visible again, no meaning shown
- No console errors

---

### Task 4: Custom word panel JS

**Files:**
- Modify: `script.js`

**Interfaces:**
- Consumes: `#vocab-panel`, `#vocab-panel-btn`, `#vocab-textarea`, `#vocab-save-btn`, `#vocab-cancel-btn` (Task 1); `getVocabList()` (Task 3)
- Produces: `localStorage['vocabCustom']` — read by `getVocabList()` on every round start

- [ ] **Step 1: Add panel open/close handler**

At the end of `script.js`, add:

```javascript
// ── Vocab custom word panel ────────────────────────────────────
document.getElementById('vocab-panel-btn').addEventListener('click', () => {
  const panel = document.getElementById('vocab-panel');
  const ta = document.getElementById('vocab-textarea');
  if (panel.classList.contains('visible')) {
    panel.classList.remove('visible');
    return;
  }
  try {
    const custom = JSON.parse(localStorage.getItem('vocabCustom') || '[]');
    ta.value = custom.map(e => `${e.word}: ${e.meaning}`).join('\n');
  } catch {
    ta.value = '';
  }
  panel.classList.add('visible');
  ta.focus();
});
```

- [ ] **Step 2: Add save handler**

```javascript
document.getElementById('vocab-save-btn').addEventListener('click', () => {
  const ta = document.getElementById('vocab-textarea');
  const entries = ta.value
    .split('\n')
    .map(line => {
      const idx = line.indexOf(':');
      if (idx < 1) return null;
      const word = line.slice(0, idx).trim().toLowerCase();
      const meaning = line.slice(idx + 1).trim();
      return word && meaning ? { word, meaning } : null;
    })
    .filter(Boolean);
  localStorage.setItem('vocabCustom', JSON.stringify(entries));
  document.getElementById('vocab-panel').classList.remove('visible');
});
```

- [ ] **Step 3: Add cancel handler**

```javascript
document.getElementById('vocab-cancel-btn').addEventListener('click', () => {
  document.getElementById('vocab-panel').classList.remove('visible');
});
```

- [ ] **Step 4: Verify custom words**

Open `index.html`, complete a vocab round to reach results:
- Click `+ vocab` → panel opens, textarea is empty
- Type: `serendipity: finding something good without looking for it`
- Click `save` → panel closes
- Start a new vocab round with value 20 — "serendipity" can now appear
- Reopen `+ vocab` → textarea is pre-filled with the saved entry
- Edit an entry, save again → next round uses updated list
- Click `cancel` → panel closes without saving
- No console errors

---

## Self-Review

**Spec coverage:**
- ✅ `vocab` tab in drill group with 10/15/20 values
- ✅ Built-in `VOCAB_LIST` (~50 entries) in `script.js`
- ✅ Custom words via `localStorage['vocabCustom']`
- ✅ `getVocabList()` merges both sources
- ✅ `selectVocabWords()` with adaptive weight support (weighted without replacement)
- ✅ Meaning shown above typing area via `#vocab-meaning`; timer + live-wpm hidden in vocab mode
- ✅ Meaning swaps on every `setCurrentWord()` call
- ✅ `+ vocab` button on results screen
- ✅ Inline panel with textarea (format: `word: meaning` per line)
- ✅ Save parses, writes localStorage, closes panel
- ✅ Cancel closes panel, no changes
- ✅ Weak words heading → `"weak vocab"`
- ✅ Adaptive weights use existing `weights` object keyed by word string

**Placeholder scan:** None found.

**Type consistency:**
- `_vocabMeanings` declared as `[]` (Task 3 Step 3), set as `string[]` (Task 3 Step 5), read as `string[]` (Task 3 Step 7) ✅
- `getVocabList()` returns `{word: string, meaning: string}[]` (Task 3 Step 2), consumed identically in Task 4 Step 1 ✅
- `selectVocabWords(count)` returns `{word, meaning}[]` (Task 3 Step 2), destructured the same way in Task 3 Step 5 ✅
