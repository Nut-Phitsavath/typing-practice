# Typing Practice Webapp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static typing practice webapp with adaptive weak-word weighting, deployable to GitHub Pages with zero build step.

**Architecture:** Three plain files — `index.html`, `style.css`, `script.js`. No dependencies except JetBrains Mono via Google Fonts CDN. A session-scoped `weights` object persists weak-word state across rounds until the page reloads.

**Tech Stack:** Vanilla HTML5 / CSS3 / JavaScript (ES6+). No build step. No test framework — verification steps use the browser directly.

---

## File Structure

| File | Responsibility |
|------|----------------|
| `index.html` | Three-screen markup: mode selector, typing area, results |
| `style.css` | Dark theme, typography, word/char states, layout |
| `script.js` | All logic: word bank, state, rendering, input, timer, results, weighting |

---

### Task 1: Create index.html

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>typing practice</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div id="app">
    <header>
      <h1>typing practice</h1>
    </header>

    <!-- Mode selector -->
    <div id="screen-mode" class="screen active">
      <div class="mode-section">
        <span class="mode-label">words</span>
        <div class="mode-options">
          <button class="mode-btn" data-mode="words" data-value="10">10</button>
          <button class="mode-btn" data-mode="words" data-value="25">25</button>
          <button class="mode-btn" data-mode="words" data-value="50">50</button>
        </div>
      </div>
      <div class="mode-section">
        <span class="mode-label">time</span>
        <div class="mode-options">
          <button class="mode-btn" data-mode="time" data-value="30">30</button>
          <button class="mode-btn" data-mode="time" data-value="60">60</button>
          <button class="mode-btn" data-mode="time" data-value="120">120</button>
        </div>
      </div>
    </div>

    <!-- Typing screen -->
    <div id="screen-typing" class="screen">
      <div id="timer-display"></div>
      <div id="words-container">
        <div id="words-display"></div>
      </div>
      <input
        id="typing-input"
        type="text"
        autocomplete="off"
        autocorrect="off"
        autocapitalize="off"
        spellcheck="false"
        tabindex="1"
      >
      <div id="restart-hint">esc — restart</div>
    </div>

    <!-- Results screen -->
    <div id="screen-results" class="screen">
      <div id="results-stats">
        <div class="stat">
          <span class="stat-value" id="result-wpm">0</span>
          <span class="stat-label">wpm</span>
        </div>
        <div class="stat">
          <span class="stat-value" id="result-acc">0</span>
          <span class="stat-label">acc</span>
        </div>
      </div>
      <div id="weak-words-section">
        <p class="weak-words-heading">weak words</p>
        <div id="weak-words-list"></div>
      </div>
      <div class="results-actions">
        <button id="next-round-btn">next round</button>
        <button id="change-mode-btn">change mode</button>
      </div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 2: Verify**

Open `index.html` in a browser via `File → Open`. Expected: page title "typing practice" with unstyled buttons (10, 25, 50 / 30, 60, 120). No errors in DevTools console.

- [ ] **Step 3: Commit**

```bash
git init
git add index.html
git commit -m "feat: add HTML scaffold"
```

---

### Task 2: Create style.css

**Files:**
- Create: `style.css`

- [ ] **Step 1: Create `style.css`**

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: #323437;
  --bg-secondary: #2c2e31;
  --text-muted: #646669;
  --text-main: #d1d0c5;
  --correct: #6ca36c;
  --incorrect: #ca4754;
  --caret: #e2b714;
  --accent: #e2b714;
  --font: 'JetBrains Mono', monospace;
}

body {
  background-color: var(--bg);
  color: var(--text-main);
  font-family: var(--font);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

#app {
  width: min(700px, 90vw);
}

header h1 {
  font-size: 1.1rem;
  color: var(--text-muted);
  font-weight: 400;
  margin-bottom: 2.5rem;
  letter-spacing: 0.05em;
}

/* ── Screens ─────────────────────────────────────────────── */
.screen {
  display: none;
}
.screen.active {
  display: block;
}

/* ── Mode Selector ───────────────────────────────────────── */
#screen-mode {
  display: none;
}
#screen-mode.active {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mode-section {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.mode-label {
  color: var(--text-muted);
  font-size: 0.85rem;
  width: 3rem;
}

.mode-options {
  display: flex;
  gap: 0.75rem;
}

.mode-btn {
  background: none;
  border: none;
  color: var(--text-muted);
  font-family: var(--font);
  font-size: 1.1rem;
  cursor: pointer;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  transition: color 0.1s, background 0.1s;
}
.mode-btn:hover {
  color: var(--text-main);
  background: var(--bg-secondary);
}

/* ── Typing Screen ───────────────────────────────────────── */
#timer-display {
  font-size: 1.5rem;
  color: var(--accent);
  margin-bottom: 1rem;
  min-height: 2rem;
  font-weight: 700;
}

#words-container {
  height: 6.5rem;
  overflow: hidden;
  position: relative;
  margin-bottom: 1.25rem;
}

#words-display {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em;
  font-size: 1.25rem;
  line-height: 1.6;
  transition: margin-top 0.15s ease;
}

.word {
  display: inline-flex;
  cursor: default;
  user-select: none;
}

.char {
  color: var(--text-muted);
  position: relative;
}

.word.current .char {
  color: var(--text-main);
}

.char.correct {
  color: var(--correct);
}

.char.incorrect {
  color: var(--incorrect);
}

/* Cursor — thin bar before the next char to type */
.char.cursor-before::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 2px;
  background: var(--caret);
  animation: blink 1s step-end infinite;
}

/* Cursor at end of word (all chars typed) */
.char.cursor-after::after {
  content: '';
  position: absolute;
  right: -2px;
  top: 0;
  height: 100%;
  width: 2px;
  background: var(--caret);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Completed words */
.word.done-correct .char {
  color: var(--correct);
  opacity: 0.65;
}

.word.done-incorrect .char.correct {
  color: var(--correct);
  opacity: 0.65;
}

.word.done-incorrect .char.incorrect {
  color: var(--incorrect);
  opacity: 0.85;
}

.word.done-incorrect .char:not(.correct):not(.incorrect) {
  opacity: 0.35;
}

/* Hidden input that captures keystrokes */
#typing-input {
  position: absolute;
  left: -9999px;
  opacity: 0;
  width: 1px;
  height: 1px;
}

#restart-hint {
  color: var(--text-muted);
  font-size: 0.75rem;
  margin-top: 0.5rem;
  opacity: 0.6;
}

/* ── Results Screen ──────────────────────────────────────── */
#results-stats {
  display: flex;
  gap: 3rem;
  margin-bottom: 2rem;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.stat-value {
  font-size: 3rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.weak-words-heading {
  color: var(--text-muted);
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
}

#weak-words-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
  min-height: 1.5rem;
}

.weak-word-tag {
  background: var(--bg-secondary);
  color: var(--incorrect);
  font-size: 0.85rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
}

.results-actions {
  display: flex;
  gap: 1rem;
}

#next-round-btn,
#change-mode-btn {
  background: none;
  border: 1px solid var(--text-muted);
  color: var(--text-muted);
  font-family: var(--font);
  font-size: 0.9rem;
  padding: 0.5rem 1.25rem;
  border-radius: 4px;
  cursor: pointer;
  transition: color 0.1s, border-color 0.1s;
}
#next-round-btn:hover,
#change-mode-btn:hover {
  color: var(--text-main);
  border-color: var(--text-main);
}
```

- [ ] **Step 2: Verify**

Refresh `index.html`. Expected: dark gray background (`#323437`), muted gray heading, two rows of styled mode buttons. Hovering a button lightens its color. No console errors.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add dark theme CSS"
```

---

### Task 3: Word bank and weighted selection

**Files:**
- Create: `script.js`

- [ ] **Step 1: Create `script.js`**

```javascript
'use strict';

// ── Word Bank ─────────────────────────────────────────────────
const WORDS = [
  "the","be","to","of","and","a","in","that","have","it",
  "for","not","on","with","he","as","you","do","at","this",
  "but","his","by","from","they","we","say","her","she","or",
  "an","will","my","one","all","would","there","their","what","so",
  "up","out","if","about","who","get","which","go","me","when",
  "make","can","like","time","no","just","him","know","take","people",
  "into","year","your","good","some","could","them","see","other","than",
  "then","now","look","only","come","its","over","think","also","back",
  "after","use","two","how","our","work","first","well","way","even",
  "new","want","because","any","these","give","day","most","us","great",
  "between","need","large","often","hand","high","place","hold","turn","face",
  "water","long","both","show","feel","house","still","move","live",
  "world","school","never","below","above","while","might","found","much","ask",
  "point","play","number","together","food","keep","child","begin",
  "walk","example","paper","group","always","music","those",
  "book","letter","until","river","car","feet","care","second",
  "enough","plain","young","ready","ever","red","list",
  "talk","bird","soon","body","dog","family","leave","song",
  "door","black","open","seem","carry","hear","stop","without","later","miss",
  "idea","eat","watch","farm","lead","light","voice","power","town",
  "fine","drive","front","teach","week","final","gave","green",
  "quick","warm","free","minute","strong","special","behind",
  "clear","produce","fact","street","nothing","course","stay",
  "wheel","full","blue","object","decide","deep","moon","island",
  "system","busy","record","boat","common","gold","possible","plane",
  "stand","own","page","answer","grow","study","learn","plant",
  "cover","sun","state","eye","last","real","few","north","white",
  "almost","mountain","cut","sometimes","being","life","true","every",
  "near","add","country","tree","start","city","earth","thought","head",
  "under","story","left","close","something","next","hard","run",
  "important","side","mile","night","sea","began","took","four",
  "once","late","far","indian","girl","let","cut","young","simple",
  "together","got","often","those","both","paper","along","might",
  "family","side","feet","night","walk","sea","grew","river","four",
  "second","stop","without","hear","once","book","miss","enough","eat",
  "face","watch","idea","lead","light","voice","power","town","fine",
  "week","gave","green","warm","free","strong","special","behind",
  "clear","fact","street","nothing","stay","full","blue","deep","moon",
  "system","record","common","possible","stand","page","answer","grow",
  "learn","cover","sun","eye","last","real","north","white","life","true"
];

// ── Session-persistent weights (survive across rounds) ────────
const weights = {};

// ── Weighted random selection ─────────────────────────────────
function selectWords(count) {
  const totalWeight = WORDS.reduce((sum, w) => sum + (weights[w] || 1), 0);
  const result = [];
  for (let i = 0; i < count; i++) {
    let rand = Math.random() * totalWeight;
    for (const w of WORDS) {
      rand -= (weights[w] || 1);
      if (rand <= 0) {
        result.push(w);
        break;
      }
    }
    if (result.length < i + 1) result.push(WORDS[0]);
  }
  return result;
}
```

- [ ] **Step 2: Verify in browser DevTools console**

Open `index.html`, open DevTools console, run:
```javascript
selectWords(10)
```
Expected: array of 10 strings (e.g. `["the", "water", "from", ...]`).

Then verify weighting:
```javascript
weights['the'] = 50;
const s = selectWords(200);
s.filter(w => w === 'the').length;
```
Expected: value noticeably higher than `~1` (e.g. 40–80), confirming "the" is heavily favoured.

- [ ] **Step 3: Commit**

```bash
git add script.js
git commit -m "feat: add word bank and weighted selection"
```

---

### Task 4: State, screen routing, and mode selector

**Files:**
- Modify: `script.js` — append below Task 3 code

- [ ] **Step 1: Append to `script.js`**

```javascript

// ── State ─────────────────────────────────────────────────────
let state = {
  mode: null,
  value: null,
  words: [],
  currentIndex: 0,
  wordStartTime: 0,
  roundStartTime: 0,
  timerInterval: null,
  timeLeft: null,
  wordStats: [],
};

// ── Screen routing ────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'screen-typing') {
    document.getElementById('typing-input').focus();
  }
}

// ── Round setup ───────────────────────────────────────────────
function startRound(mode, value) {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
  }
  state = {
    mode,
    value,
    words: selectWords(mode === 'words' ? value : 250),
    currentIndex: 0,
    wordStartTime: 0,
    roundStartTime: 0,
    timerInterval: null,
    timeLeft: mode === 'time' ? value : null,
    wordStats: [],
  };
  renderWords();
  showScreen('screen-typing');
  const input = document.getElementById('typing-input');
  input.value = '';
  input.focus();
  state.roundStartTime = performance.now();
  state.wordStartTime = performance.now();
  if (mode === 'time') {
    updateTimerDisplay();
    state.timerInterval = setInterval(tickTimer, 200);
  } else {
    document.getElementById('timer-display').textContent = '';
  }
}

// ── Event: mode buttons ───────────────────────────────────────
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    startRound(btn.dataset.mode, parseInt(btn.dataset.value, 10));
  });
});

// ── Event: Escape — return to mode selector ───────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    showScreen('screen-mode');
  }
});

// ── Event: click typing area to re-focus input ────────────────
document.getElementById('screen-typing').addEventListener('click', () => {
  document.getElementById('typing-input').focus();
});
```

- [ ] **Step 2: Verify**

Reload page. Click **25** under words → typing screen appears (empty, no words yet — `renderWords` not implemented yet). Check console: no errors. Press **Escape** → mode selector returns. Click **60** under time → typing screen. Press **Escape** → back to mode selector.

- [ ] **Step 3: Commit**

```bash
git add script.js
git commit -m "feat: add state management and mode selector wiring"
```

---

### Task 5: Word display and typing engine

**Files:**
- Modify: `script.js` — append below Task 4 code

- [ ] **Step 1: Append to `script.js`**

```javascript

// ── Word display ──────────────────────────────────────────────
function renderWords() {
  const display = document.getElementById('words-display');
  display.style.marginTop = '0px';
  display.innerHTML = state.words
    .map((word, i) => {
      const chars = word.split('').map(c => `<span class="char">${c}</span>`).join('');
      return `<span class="word" data-index="${i}">${chars}</span>`;
    })
    .join('');
  setCurrentWord();
  updateCurrentWord('');
}

function setCurrentWord() {
  document.querySelectorAll('.word').forEach((el, i) => {
    el.classList.toggle('current', i === state.currentIndex);
  });
}

function updateCurrentWord(typed) {
  const wordEl = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  if (!wordEl) return;
  const word = state.words[state.currentIndex];
  const chars = wordEl.querySelectorAll('.char');
  chars.forEach((charEl, i) => {
    charEl.className = 'char';
    if (i < typed.length) {
      charEl.classList.add(typed[i] === word[i] ? 'correct' : 'incorrect');
    }
    if (i === typed.length) charEl.classList.add('cursor-before');
  });
  if (typed.length >= word.length && chars.length > 0) {
    chars[chars.length - 1].classList.add('cursor-after');
  }
}

function scrollWordsDisplay() {
  const display = document.getElementById('words-display');
  const el = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  if (!el) return;
  display.style.marginTop = `-${el.offsetTop}px`;
}

// ── Input handling ────────────────────────────────────────────
function countErrors(typed, word) {
  let errors = 0;
  const len = Math.max(typed.length, word.length);
  for (let i = 0; i < len; i++) {
    if ((typed[i] || '') !== (word[i] || '')) errors++;
  }
  return errors;
}

function advanceWord(typed) {
  const word = state.words[state.currentIndex];
  const timeMs = performance.now() - state.wordStartTime;
  const errors = countErrors(typed, word);

  state.wordStats.push({ word, errors, timeMs });

  const wordEl = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  if (wordEl) {
    wordEl.classList.remove('current');
    wordEl.classList.add(errors === 0 ? 'done-correct' : 'done-incorrect');
  }

  state.currentIndex++;

  if (state.mode === 'words' && state.currentIndex >= state.words.length) {
    endRound();
    return;
  }

  if (state.currentIndex < state.words.length) {
    setCurrentWord();
    updateCurrentWord('');
    scrollWordsDisplay();
    state.wordStartTime = performance.now();
  }
}

function handleInput(e) {
  const typed = e.target.value;
  if (typed.includes(' ')) {
    const word = typed.trim();
    e.target.value = '';
    advanceWord(word);
    return;
  }
  updateCurrentWord(typed);
}

document.getElementById('typing-input').addEventListener('input', handleInput);
```

- [ ] **Step 2: Verify**

Click **10** under words. Expected:
- 10 words appear, muted gray
- First word is brighter (current) with a blinking yellow cursor before the first letter
- Typing a letter: green = correct, red = incorrect
- Pressing Space: current word fades to green (no errors) or shows red chars (errors); cursor moves to next word
- When the active word moves to a new row, the words-display shifts up smoothly

After typing all 10 words the screen goes blank (results not wired yet — `endRound` undefined). Check console: the only expected error is `endRound is not defined`. No other errors.

- [ ] **Step 3: Commit**

```bash
git add script.js
git commit -m "feat: add word display and typing engine"
```

---

### Task 6: Timer for time mode

**Files:**
- Modify: `script.js` — append below Task 5 code

- [ ] **Step 1: Append to `script.js`**

```javascript

// ── Timer ─────────────────────────────────────────────────────
function updateTimerDisplay() {
  document.getElementById('timer-display').textContent = Math.ceil(state.timeLeft);
}

function tickTimer() {
  state.timeLeft -= 0.2;
  updateTimerDisplay();
  if (state.timeLeft <= 0) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    endRound();
  }
}
```

- [ ] **Step 2: Verify**

Click **30** under time. Expected: yellow countdown from 30 visible above the words. Words appear and typing works. When timer reaches 0 the round ends (console error `endRound is not defined` — still expected at this stage). No other errors.

- [ ] **Step 3: Commit**

```bash
git add script.js
git commit -m "feat: add countdown timer for time mode"
```

---

### Task 7: Results, weak word tracking, and next round

**Files:**
- Modify: `script.js` — append below Task 6 code

- [ ] **Step 1: Append to `script.js`**

```javascript

// ── Results ───────────────────────────────────────────────────
function calcWpm() {
  const elapsed = (performance.now() - state.roundStartTime) / 60000;
  if (elapsed === 0) return 0;
  if (state.mode === 'words') {
    return Math.round(state.wordStats.length / elapsed);
  }
  return Math.round(state.wordStats.length / (state.value / 60));
}

function calcAcc() {
  if (state.wordStats.length === 0) return 100;
  const totalExpected = state.wordStats.reduce((sum, s) => sum + s.word.length, 0);
  const totalErrors = state.wordStats.reduce((sum, s) => sum + s.errors, 0);
  return Math.round(Math.max(0, (totalExpected - totalErrors) / totalExpected * 100));
}

function getWeakWords() {
  if (state.wordStats.length === 0) return [];
  const avgTime = state.wordStats.reduce((sum, s) => sum + s.timeMs, 0) / state.wordStats.length;
  return [...new Set(
    state.wordStats
      .filter(s => s.errors > 0 || s.timeMs > avgTime * 1.5)
      .map(s => s.word)
  )];
}

function updateWeights() {
  if (state.wordStats.length === 0) return;
  const avgTime = state.wordStats.reduce((sum, s) => sum + s.timeMs, 0) / state.wordStats.length;
  state.wordStats.forEach(s => {
    if (s.errors > 0 || s.timeMs > avgTime * 1.5) {
      weights[s.word] = (weights[s.word] || 1) + 2;
    }
  });
}

function showResults(wpm, acc, weakWords) {
  document.getElementById('result-wpm').textContent = wpm;
  document.getElementById('result-acc').textContent = acc + '%';
  const list = document.getElementById('weak-words-list');
  if (weakWords.length === 0) {
    list.innerHTML = '<span style="color:var(--text-muted);font-size:0.85rem">none — great job!</span>';
  } else {
    list.innerHTML = weakWords
      .map(w => `<span class="weak-word-tag">${w}</span>`)
      .join('');
  }
  showScreen('screen-results');
}

function endRound() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  const wpm = calcWpm();
  const acc = calcAcc();
  const weakWords = getWeakWords();
  updateWeights();
  showResults(wpm, acc, weakWords);
}

// ── Event: next round (same mode + value, adapted weights) ────
document.getElementById('next-round-btn').addEventListener('click', () => {
  startRound(state.mode, state.value);
});

// ── Event: change mode ────────────────────────────────────────
document.getElementById('change-mode-btn').addEventListener('click', () => {
  showScreen('screen-mode');
});
```

- [ ] **Step 2: Verify the full flow — words mode**

1. Click **10** under words
2. Type all 10 words — intentionally mistype 2 or 3 (type a wrong letter before pressing Space)
3. After the last word, results screen appears showing WPM (a number) and accuracy (e.g. `80%`)
4. Weak words section lists the mistyped words as red tags
5. Click **next round** — a new 10-word round starts
6. In DevTools console run `weights` — expected: entries like `{ the: 3, and: 3 }` for mistyped words
7. Play 3–4 rounds, intentionally mistyping the same words — run `weights` again, confirm those entries grow (e.g. `{ the: 7 }`)
8. In a round where you type everything perfectly, results show "none — great job!" for weak words

- [ ] **Step 3: Verify the full flow — time mode**

1. Click **60** under time
2. Type words until the timer reaches 0
3. Results screen shows WPM and accuracy for words typed within the 60 seconds
4. Click **next round** — a new 60-second round starts with weighted words
5. Click **change mode** → mode selector returns

- [ ] **Step 4: Commit**

```bash
git add script.js
git commit -m "feat: add results screen and adaptive weak-word weighting"
```

---

## GitHub Pages Deployment

1. Push to GitHub: `git remote add origin <your-repo-url> && git push -u origin main`
2. In repo **Settings → Pages**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`
3. Wait ~1 minute, then visit `https://<username>.github.io/<repo-name>/`
