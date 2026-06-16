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

// ── Toggles ───────────────────────────────────────────────────
let adaptiveEnabled = true;
let soundEnabled = true;
let strictEnabled = false;

// ── Session-persistent weights (survive across rounds) ────────
const weights = {};
const charWeights = {};   // first-char selection weights for chars mode
const bigramWeights = {}; // transition weights: how hard is char-pair "ab", "th", etc.

const ALPHABET   = 'abcdefghijklmnopqrstuvwxyz'.split('');
const LEFT_HAND  = ['q','w','e','r','t','a','s','d','f','g','z','x','c','v','b'];
const RIGHT_HAND = ['y','u','i','o','p','h','j','k','l','n','m'];

const HAND_MODES = new Set(['chars','left','right']);

// ── Keyboard visual ───────────────────────────────────────────
const KEYBOARD_ROWS = [
  { keys: ['q','w','e','r','t','y','u','i','o','p'], offset: 0  },
  { keys: ['a','s','d','f','g','h','j','k','l'],     offset: 20 },
  { keys: ['z','x','c','v','b','n','m'],             offset: 40 },
];

// Finger index 0-7: L-pinky, L-ring, L-middle, L-index, R-index, R-middle, R-ring, R-pinky
const KEY_FINGER = {
  q:0, a:0, z:0,
  w:1, s:1, x:1,
  e:2, d:2, c:2,
  r:3, f:3, v:3, t:3, g:3, b:3,
  y:4, h:4, n:4, u:4, j:4, m:4,
  i:5, k:5,
  o:6, l:6,
  p:7,
};

function buildKeyboard() {
  const display = document.getElementById('keyboard-display');
  KEYBOARD_ROWS.forEach(({ keys, offset }) => {
    const row = document.createElement('div');
    row.className = 'kb-row';
    row.style.paddingLeft = offset + 'px';
    keys.forEach(key => {
      const el = document.createElement('div');
      el.className = 'kb-key';
      el.dataset.key = key;
      if (KEY_FINGER[key] !== undefined) el.dataset.finger = KEY_FINGER[key];
      el.textContent = key;
      row.appendChild(el);
    });
    display.appendChild(row);
  });
  const spaceRow = document.createElement('div');
  spaceRow.className = 'kb-row';
  spaceRow.style.paddingLeft = '90px';
  const spaceEl = document.createElement('div');
  spaceEl.className = 'kb-key kb-space';
  spaceEl.dataset.key = ' ';
  spaceEl.textContent = 'space';
  spaceRow.appendChild(spaceEl);
  display.appendChild(spaceRow);
}

function updateKeyHighlight(nextChar) {
  document.querySelectorAll('.kb-key.kb-active').forEach(k => k.classList.remove('kb-active'));
  if (!nextChar) return;
  const target = nextChar.toLowerCase();
  document.querySelectorAll('.kb-key').forEach(k => {
    if (k.dataset.key === target) k.classList.add('kb-active');
  });
}

buildKeyboard();

// ── Weighted random selection (without replacement within a round) ──
function selectWords(count) {
  let pool = [...new Set(WORDS)]; // deduplicate on each call
  const result = [];
  for (let i = 0; i < count; i++) {
    if (pool.length === 0) pool = [...new Set(WORDS)]; // refill when exhausted
    const wt = w => adaptiveEnabled ? (weights[w] || 1) : 1;
    const totalWeight = pool.reduce((sum, w) => sum + wt(w), 0);
    let rand = Math.random() * totalWeight;
    let selectedIdx = pool.length - 1;
    for (let j = 0; j < pool.length; j++) {
      rand -= wt(pool[j]);
      if (rand <= 0) { selectedIdx = j; break; }
    }
    result.push(pool[selectedIdx]);
    pool.splice(selectedIdx, 1);
  }
  return result;
}

// ── Char mode word generator (bigram-based) ───────────────────
function weightedCharPick(prev, alpha) {
  const cw = c => adaptiveEnabled ? (charWeights[c] || 1) : 1;
  const bw = bg => adaptiveEnabled ? (bigramWeights[bg] || 1) : 1;
  // Combine standalone char weakness with bigram weakness at every position
  // (not just the first letter) so weak chars actually show up more often.
  // Geometric mean keeps the combined weight in the same 1-10 range as each
  // individual signal instead of letting the product run up to 100.
  const weight = prev === null ? cw : c => Math.sqrt(cw(c) * bw(prev + c));
  const total = alpha.reduce((s, c) => s + weight(c), 0);
  let r = Math.random() * total;
  for (const c of alpha) { r -= weight(c); if (r <= 0) return c; }
  return alpha[alpha.length - 1];
}

function generateCharWords(count, alpha) {
  alpha = alpha || ALPHABET;
  const words = [];
  for (let i = 0; i < count; i++) {
    const len = 4 + Math.floor(Math.random() * 4);
    let word = '', prev = null;
    while (word.length < len) { prev = weightedCharPick(prev, alpha); word += prev; }
    words.push(word);
  }
  return words;
}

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
function highlightLastMode() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === state.mode);
  });
  document.querySelectorAll('.value-set').forEach(vs => {
    vs.classList.toggle('active', vs.dataset.mode === state.mode);
  });
  document.querySelectorAll('.mode-btn[data-value]').forEach(btn => {
    btn.classList.toggle('active',
      btn.dataset.mode === state.mode &&
      parseInt(btn.dataset.value, 10) === state.value
    );
  });
}

function showScreen(id) {
  const typing  = document.getElementById('typing-state');
  const results = document.getElementById('results-state');
  if (id === 'screen-typing' || id === 'screen-mode') {
    typing.classList.add('active');
    results.classList.remove('active');
    highlightLastMode();
    document.getElementById('typing-input').focus();
  } else if (id === 'screen-results') {
    results.classList.add('active');
    typing.classList.remove('active');
  }
}

// ── Round setup ───────────────────────────────────────────────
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
    currentIndex: 0,
    wordStartTime: now,
    roundStartTime: now,
    timerInterval: null,
    timeLeft: mode === 'time' ? value : null,
    wordStats: [],
    roundEnded: false,
    correctKeystrokes: 0,
    totalKeystrokes: 0,
    prevInputLen: 0,
    charErrors: {},
    bigramErrors: {},
  };
  renderWords();
  showScreen('screen-typing');
  document.getElementById('typing-input').value = '';
  document.getElementById('live-wpm').textContent = '';
  if (mode === 'time') {
    updateTimerDisplay();
    state.timerInterval = setInterval(tickTimer, 200);
  } else {
    document.getElementById('timer-display').textContent = '';
  }
  updateHandHighlight(mode);
}

// ── Event: adaptive toggle ───────────────────────────────────
function isWordWeak(word) {
  if (!adaptiveEnabled) return false;
  if (HAND_MODES.has(state.mode)) {
    for (let i = 0; i < word.length; i++) {
      if ((charWeights[word[i]] || 1) > 1) return true;
      if (i > 0 && (bigramWeights[word[i - 1] + word[i]] || 1) > 1) return true;
    }
    return false;
  }
  return (weights[word] || 1) > 1;
}

function refreshWeakHighlights() {
  state.words.forEach((word, i) => {
    const el = document.querySelector(`.word[data-index="${i}"]`);
    if (el) el.classList.toggle('weak', isWordWeak(word));
  });
}

document.getElementById('adaptive-toggle-item').addEventListener('click', () => {
  adaptiveEnabled = !adaptiveEnabled;
  document.getElementById('adaptive-track').classList.toggle('on', adaptiveEnabled);
  refreshWeakHighlights();
  if (state.roundEnded) startRound(state.mode, state.value);
});

document.getElementById('sound-toggle-item').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  document.getElementById('sound-track').classList.toggle('on', soundEnabled);
});

document.getElementById('strict-toggle-item').addEventListener('click', () => {
  strictEnabled = !strictEnabled;
  document.getElementById('strict-track').classList.toggle('on', strictEnabled);
});

// ── Last-used value per mode (remembered across tab switches) ──
const modeLastValue = { words: 25, time: 30, chars: 20, left: 10, right: 10 };

// ── Event: mode type tabs ─────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    if (mode === state.mode) return; // already on this mode — don't nuke progress
    startRound(mode, modeLastValue[mode] || 25);
  });
});

// ── Event: mode buttons ───────────────────────────────────────
document.querySelectorAll('.mode-btn[data-value]').forEach(btn => {
  btn.addEventListener('click', () => {
    startRound(btn.dataset.mode, parseInt(btn.dataset.value, 10));
  });
});

// Custom value inputs
document.querySelectorAll('.custom-trigger').forEach(trigger => {
  const mode  = trigger.dataset.mode;
  const wrap  = trigger.closest('.mode-custom-wrap');
  const input = wrap.querySelector('.custom-input');

  function openCustom() {
    trigger.style.display = 'none';
    input.classList.add('visible');
    input.value = '';
    input.focus();
  }

  function closeCustom() {
    input.classList.remove('visible');
    input.value = '';
    trigger.style.display = '';
  }

  trigger.addEventListener('click', openCustom);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = parseInt(input.value, 10);
      if (val > 0) { closeCustom(); startRound(mode, val); }
    } else if (e.key === 'Escape') {
      closeCustom();
    }
    e.stopPropagation(); // don't let esc/tab bubble to global handlers
  });

  input.addEventListener('blur', closeCustom);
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
  if (e.key === 'Tab') {
    const onTyping  = document.getElementById('typing-state').classList.contains('active');
    const onResults = document.getElementById('results-state').classList.contains('active');
    if ((onTyping || onResults) && state.mode !== null) {
      e.preventDefault();
      startRound(state.mode, state.value);
    }
  }
});

// ── Event: click typing area to re-focus input ────────────────
document.getElementById('screen-typing').addEventListener('click', () => {
  document.getElementById('typing-input').focus();
});

// ── Word display ──────────────────────────────────────────────
function renderWords() {
  const display = document.getElementById('words-display');
  display.style.transform = 'translateY(0)';
  display.innerHTML = state.words
    .map((word, i) => {
      const isWeak = isWordWeak(word);
      const chars = word.split('').map(c => `<span class="char">${c}</span>`).join('');
      return `<span class="word${isWeak ? ' weak' : ''}" data-index="${i}">${chars}</span>`;
    })
    .join('');
  setCurrentWord();
  updateCurrentWord('');
  startCaretBlink();
}

function setCurrentWord() {
  document.querySelectorAll('#words-display .word').forEach((el, i) => {
    el.classList.toggle('current', i === state.currentIndex);
  });
}

const MAX_EXTRA = 15;
let _caretWordIndex = -1;
let _caretBlinkTimer = null;
let _kbErrorTimer = null;

function flashKeyError(char) {
  if (!char) return;
  clearTimeout(_kbErrorTimer);
  document.querySelectorAll('.kb-key.kb-error').forEach(k => k.classList.remove('kb-error'));
  const el = document.querySelector(`.kb-key[data-key="${char.toLowerCase()}"]`);
  if (el) el.classList.add('kb-error');
  _kbErrorTimer = setTimeout(() => {
    document.querySelectorAll('.kb-key.kb-error').forEach(k => k.classList.remove('kb-error'));
  }, 300);
}

function updateHandHighlight(mode) {
  document.querySelectorAll('.kb-key[data-finger]').forEach(k => {
    const f = parseInt(k.dataset.finger, 10);
    const dim = (mode === 'left' && f >= 4) || (mode === 'right' && f <= 3);
    k.classList.toggle('kb-dim', dim);
  });
}

function startCaretBlink() {
  const el = document.getElementById('caret');
  if (el) el.classList.add('blinking');
}

function pauseCaretBlink() {
  const el = document.getElementById('caret');
  if (!el) return;
  el.classList.remove('blinking');
  clearTimeout(_caretBlinkTimer);
  _caretBlinkTimer = setTimeout(startCaretBlink, 1000);
}

function updateCurrentWord(typed) {
  const wordEl = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  if (!wordEl) return;
  const word = state.words[state.currentIndex];

  wordEl.querySelectorAll('.extra').forEach(el => el.remove());

  const chars = wordEl.querySelectorAll('.char');
  chars.forEach((charEl, i) => {
    charEl.className = 'char';
    if (i < typed.length) {
      charEl.classList.add(typed[i] === word[i] ? 'correct' : 'incorrect');
    }
  });

  if (typed.length > word.length) {
    const cap = Math.min(typed.length, word.length + MAX_EXTRA);
    for (let i = word.length; i < cap; i++) {
      const span = document.createElement('span');
      span.className = 'char incorrect extra';
      span.textContent = typed[i];
      wordEl.appendChild(span);
    }
  }

  updateCaret(typed);
  updateKeyHighlight(typed.length < word.length ? word[typed.length] : ' ');
}

function updateCaret(typed) {
  const caretEl  = document.getElementById('caret');
  const wordEl   = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  const screenEl = document.getElementById('screen-typing');
  if (!caretEl) return;

  if (!wordEl || !screenEl) { caretEl.style.opacity = '0'; return; }
  caretEl.style.opacity = '';

  const instant = state.currentIndex !== _caretWordIndex;
  _caretWordIndex = state.currentIndex;

  // chars includes extras (they have class "char" too); get non-extra count via word length
  const word   = state.words[state.currentIndex];
  const chars  = wordEl.querySelectorAll('.char:not(.extra)');
  const extras = wordEl.querySelectorAll('.extra');

  let targetEl, afterTarget;
  if (typed.length < chars.length) {
    targetEl    = chars[typed.length];
    afterTarget = false;
  } else {
    const all   = [...chars, ...extras];
    targetEl    = all[all.length - 1] || chars[chars.length - 1];
    afterTarget = true;
  }
  if (!targetEl) return;

  const cRect = targetEl.getBoundingClientRect();
  const sRect = screenEl.getBoundingClientRect();
  const x = (afterTarget ? cRect.right : cRect.left) - sRect.left;
  const y = cRect.top - sRect.top;

  if (instant) {
    // Synchronous double-reflow: apply position with no transition, then re-enable
    caretEl.style.transition = 'none';
    void caretEl.offsetHeight;          // flush: transition:none takes effect
    caretEl.style.height    = `${cRect.height}px`;
    caretEl.style.transform = `translate(${x}px, ${y}px)`;
    void caretEl.offsetHeight;          // flush: transform applied instantly
    caretEl.style.transition = '';      // restore smooth transition
  } else {
    caretEl.style.height    = `${cRect.height}px`;
    caretEl.style.transform = `translate(${x}px, ${y}px)`;
  }
}

function getLineHeight() {
  const words = document.querySelectorAll('#words-display .word');
  for (let i = 1; i < words.length; i++) {
    if (words[i].offsetTop > words[0].offsetTop) return words[i].offsetTop;
  }
  return parseFloat(getComputedStyle(document.getElementById('words-display')).fontSize) * 1.8;
}

function scrollWordsDisplay() {
  const display = document.getElementById('words-display');
  const wordEl  = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  if (!wordEl) return;
  const lineH        = getLineHeight();
  const targetScroll = Math.max(0, wordEl.offsetTop - lineH);
  display.style.transform = `translateY(-${targetScroll}px)`;
}

// ── Input handling ────────────────────────────────────────────
function countErrors(typed, word) {
  let errors = 0;
  for (let i = 0; i < word.length; i++) {
    if ((typed[i] || '') !== word[i]) errors++;
  }
  return errors;
}

function advanceWord(typed) {
  const word = state.words[state.currentIndex];
  const timeMs = performance.now() - state.wordStartTime;
  const errors = countErrors(typed, word);

  state.wordStats.push({ word, typed, timeMs });

  const wordEl = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  if (wordEl) {
    wordEl.querySelectorAll('.extra').forEach(el => el.remove());
    wordEl.classList.remove('current');
    wordEl.classList.add(errors === 0 ? 'done-correct' : 'done-incorrect');
  }
  updateLiveWpm();

  state.currentIndex++;

  if ((state.mode === 'words' || HAND_MODES.has(state.mode)) && state.currentIndex >= state.words.length) {
    endRound();
    return;
  }
  if (state.currentIndex >= state.words.length) return;

  state.prevInputLen = 0;
  setCurrentWord();
  scrollWordsDisplay();
  updateCurrentWord('');
  state.wordStartTime = performance.now();
}

function handleInput(e) {
  pauseCaretBlink();
  playKeyClick();
  const typed = e.target.value;

  // Count raw keystrokes before space-advance clears the input
  if (!typed.includes(' ') && typed.length > state.prevInputLen) {
    const word = state.words[state.currentIndex];
    for (let i = state.prevInputLen; i < typed.length; i++) {
      state.totalKeystrokes++;
      if (i < word.length && typed[i] === word[i]) {
        state.correctKeystrokes++;
      } else if (i < word.length) {
        state.charErrors[word[i]] = (state.charErrors[word[i]] || 0) + 1;
        if (i > 0) {
          const bg = word[i - 1] + word[i];
          state.bigramErrors[bg] = (state.bigramErrors[bg] || 0) + 1;
        }
        flashKeyError(typed[i]);
      }
    }
  }
  state.prevInputLen = typed.includes(' ') ? 0 : typed.length;

  if (typed.includes(' ')) {
    const trimmed = typed.trim();
    if (!strictEnabled || trimmed === state.words[state.currentIndex]) {
      e.target.value = '';
      advanceWord(trimmed);
    } else {
      e.target.value = trimmed;
      state.prevInputLen = trimmed.length;
      updateCurrentWord(trimmed);
      const errWordEl = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
      if (errWordEl) {
        errWordEl.classList.remove('shake');
        void errWordEl.offsetHeight;
        errWordEl.classList.add('shake');
        errWordEl.addEventListener('animationend', () => errWordEl.classList.remove('shake'), { once: true });
      }
    }
    return;
  }
  // Cap extra characters
  if (typed.length > state.words[state.currentIndex].length + MAX_EXTRA) {
    e.target.value = typed.slice(0, state.words[state.currentIndex].length + MAX_EXTRA);
    return;
  }
  updateCurrentWord(typed);
  if ((state.mode === 'words' || HAND_MODES.has(state.mode)) &&
      state.currentIndex === state.words.length - 1 &&
      typed.length >= state.words[state.currentIndex].length) {
    e.target.value = '';
    advanceWord(typed);
  }
}

document.getElementById('typing-input').addEventListener('input', handleInput);

// Backspace on empty input → restore previous word
document.getElementById('typing-input').addEventListener('keydown', (e) => {
  if (e.key !== 'Backspace') return;
  const input = e.target;
  if (input.value !== '' || state.currentIndex === 0 || !state.wordStats.length) return;

  e.preventDefault();
  const prev = state.wordStats.pop();
  state.currentIndex--;

  const prevWordEl = document.querySelector(`.word[data-index="${state.currentIndex}"]`);
  if (prevWordEl) prevWordEl.classList.remove('done-correct', 'done-incorrect');

  setCurrentWord();
  scrollWordsDisplay();
  input.value          = prev.typed;
  state.prevInputLen   = prev.typed.length;
  updateCurrentWord(prev.typed);
  state.wordStartTime  = performance.now();
});

// ── Audio ─────────────────────────────────────────────────────
let _audioCtx = null;

function getAudioCtx() {
  if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (_audioCtx.state === 'suspended') _audioCtx.resume();
  return _audioCtx;
}

function playKeyClick() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;

    // High click — short noise burst through bandpass
    const sz = Math.floor(ctx.sampleRate * 0.012);
    const buf = ctx.createBuffer(1, sz, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < sz; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / sz, 4);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bpf = ctx.createBiquadFilter();
    bpf.type = 'bandpass'; bpf.frequency.value = 3500; bpf.Q.value = 0.8;
    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.18, now);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.015);
    src.connect(bpf); bpf.connect(g1); g1.connect(ctx.destination);
    src.start(now);

    // Low thud — oscillator that drops in pitch
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.025);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.06, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(g2); g2.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.04);
  } catch (e) { /* audio not available */ }
}

// ── Timer ─────────────────────────────────────────────────────
function updateTimerDisplay() {
  document.getElementById('timer-display').textContent = Math.ceil(state.timeLeft);
}

function tickTimer() {
  state.timeLeft -= 0.2;
  updateTimerDisplay();
  updateLiveWpm();
  if (state.timeLeft <= 0) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    endRound();
  }
}

// ── Live WPM ──────────────────────────────────────────────────
function calcLiveWpm() {
  if (state.wordStats.length === 0) return 0;
  let correctChars = 0;
  state.wordStats.forEach(({ typed, word }) => {
    for (let i = 0; i < word.length; i++) {
      if ((typed[i] || '') === word[i]) correctChars++;
    }
    correctChars++; // space
  });
  const elapsed = (performance.now() - state.roundStartTime) / 60000;
  if (elapsed < 1 / 60) return 0;
  return Math.round(correctChars / 5 / elapsed);
}

function updateLiveWpm() {
  const wpm = calcLiveWpm();
  document.getElementById('live-wpm').textContent = wpm > 0 ? wpm + ' wpm' : '';
}

// ── Results ───────────────────────────────────────────────────
function elapsedMinutes() {
  const ms = state.mode === 'time'
    ? state.value * 1000
    : performance.now() - state.roundStartTime;
  return ms / 60000 || 0.0001;
}

function calcWpm() {
  let correctChars = 0;
  state.wordStats.forEach(({ typed, word }) => {
    for (let i = 0; i < word.length; i++) {
      if ((typed[i] || '') === word[i]) correctChars++;
    }
    correctChars++; // the space pressed to submit each word
  });
  return Math.round(correctChars / 5 / elapsedMinutes());
}

function calcRawWpm() {
  // every forward keystroke (chars + spaces), no backspaces
  const all = state.totalKeystrokes + state.wordStats.length;
  return Math.round(all / 5 / elapsedMinutes());
}

function calcAcc() {
  if (state.totalKeystrokes === 0) return 100;
  return Math.round(state.correctKeystrokes / state.totalKeystrokes * 100);
}

function calcConsistency() {
  if (state.wordStats.length < 2) return 100;
  // per-word WPM (chars + space / 5 / time)
  const wpms = state.wordStats.map(({ word, timeMs }) =>
    timeMs > 0 ? (word.length + 1) / 5 / (timeMs / 60000) : 0
  );
  const mean = wpms.reduce((a, b) => a + b, 0) / wpms.length;
  if (mean === 0) return 100;
  const stddev = Math.sqrt(wpms.reduce((s, w) => s + (w - mean) ** 2, 0) / wpms.length);
  return Math.max(0, Math.round((1 - stddev / mean) * 100));
}

function calcAvgWordTime() {
  if (state.wordStats.length === 0) return 0;
  return state.wordStats.reduce((sum, s) => sum + s.timeMs, 0) / state.wordStats.length;
}

function slowestWords() {
  // Always flag the slowest 30% by time-per-char (minimum 1 word)
  const count = Math.max(1, Math.ceil(state.wordStats.length * 0.3));
  return new Set(
    [...state.wordStats]
      .sort((a, b) => (b.timeMs / b.word.length) - (a.timeMs / a.word.length))
      .slice(0, count)
      .map(s => s.word)
  );
}

function getWeakWords() {
  if (state.wordStats.length === 0) return [];
  const slow = slowestWords();
  return [...new Set(
    state.wordStats
      .filter(s => countErrors(s.typed, s.word) > 0 || slow.has(s.word))
      .map(s => s.word)
  )];
}

function getWeakChars() {
  if (state.wordStats.length === 0) return [];
  const bigramErr = state.bigramErrors;
  const charErr = state.charErrors;
  const weakBigrams = Object.entries(bigramErr)
    .sort((a, b) => b[1] - a[1]).map(([bg]) => bg);
  const weakChars = Object.entries(charErr)
    .sort((a, b) => b[1] - a[1])
    .map(([c]) => c)
    .filter(c => !weakBigrams.some(bg => bg.includes(c)));
  return [...weakBigrams, ...weakChars];
}

function updateCharWeights() {
  const charErr = state.charErrors;
  const bigramErr = state.bigramErrors;

  // Char weights — boost errored chars, decay clean ones
  ALPHABET.forEach(ch => {
    if ((charErr[ch] || 0) > 0) {
      charWeights[ch] = Math.min((charWeights[ch] || 1) + 2, 10);
    } else if ((charWeights[ch] || 1) > 1) {
      charWeights[ch] = Math.max(1, charWeights[ch] - 1);
    }
  });

  // Bigram weights — boost errored transitions, decay clean ones
  const allBigrams = new Set([...Object.keys(bigramWeights), ...Object.keys(bigramErr)]);
  allBigrams.forEach(bg => {
    if ((bigramErr[bg] || 0) > 0) {
      bigramWeights[bg] = Math.min((bigramWeights[bg] || 1) + 2, 10);
    } else if ((bigramWeights[bg] || 1) > 1) {
      bigramWeights[bg] = Math.max(1, bigramWeights[bg] - 1);
    }
  });
}

function getSimilarWords(word) {
  const all = [...new Set(WORDS)];
  const prefix2 = word.slice(0, 2);
  const suffix2 = word.slice(-2);
  const trigrams = new Set();
  for (let i = 0; i <= word.length - 3; i++) {
    trigrams.add(word.slice(i, i + 3));
  }
  return all.filter(w => {
    if (w === word) return false;
    if (word.length >= 2 && w.startsWith(prefix2)) return true;
    if (word.length >= 2 && w.endsWith(suffix2)) return true;
    for (let i = 0; i <= w.length - 3; i++) {
      if (trigrams.has(w.slice(i, i + 3))) return true;
    }
    return false;
  });
}

function updateWeights() {
  if (state.wordStats.length === 0) return;
  const slow = slowestWords();
  state.wordStats.forEach(s => {
    if (countErrors(s.typed, s.word) > 0 || slow.has(s.word)) {
      weights[s.word] = Math.min((weights[s.word] || 1) + 2, 10);
      getSimilarWords(s.word).forEach(w => {
        weights[w] = Math.min((weights[w] || 1) + 1, 10);
      });
    } else if ((weights[s.word] || 1) > 1) {
      weights[s.word] = Math.max(1, weights[s.word] - 1);
    }
  });
}

function showResults(wpm, raw, acc, con, weakWords) {
  document.getElementById('result-wpm').textContent = wpm;
  document.getElementById('result-raw').textContent = raw;
  document.getElementById('result-acc').textContent = acc + '%';
  document.getElementById('result-con').textContent = con + '%';
  const headings = { chars: 'weak chars', left: 'weak chars (left hand)', right: 'weak chars (right hand)' };
  document.querySelector('.weak-words-heading').textContent =
    headings[state.mode] || 'weak words';
  const list = document.getElementById('weak-words-list');
  list.textContent = '';
  if (weakWords.length === 0) {
    const msg = document.createElement('span');
    msg.style.cssText = 'color:var(--text-muted);font-size:0.85rem';
    msg.textContent = 'none — great job!';
    list.appendChild(msg);
  } else {
    weakWords.forEach(w => {
      const tag = document.createElement('span');
      tag.className = 'weak-word-tag';
      tag.textContent = w;
      list.appendChild(tag);
    });
  }
  showScreen('screen-results');
}

function endRound() {
  if (state.roundEnded) return;
  state.roundEnded = true;
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  const wpm  = calcWpm();
  const raw  = calcRawWpm();
  const acc  = calcAcc();
  const con  = calcConsistency();
  const weakItems = HAND_MODES.has(state.mode) ? getWeakChars() : getWeakWords();
  if (adaptiveEnabled) {
    if (HAND_MODES.has(state.mode)) updateCharWeights(); else updateWeights();
  }
  updateKeyHighlight(null);
  clearTimeout(_caretBlinkTimer);
  clearTimeout(_kbErrorTimer);
  document.querySelectorAll('.kb-key.kb-error').forEach(k => k.classList.remove('kb-error'));
  const caretEl = document.getElementById('caret');
  if (caretEl) { caretEl.classList.remove('blinking'); caretEl.style.opacity = '0'; }
  showResults(wpm, raw, acc, con, weakItems);
}

// ── Event: next round (same mode + value, adapted weights) ────
document.getElementById('next-round-btn').addEventListener('click', () => {
  startRound(state.mode, state.value);
});

// ── Initialize — show words immediately on load ───────────────
startRound('words', 25);
