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
const modeLastValue = { words: 25, time: 30, chars: 20, left: 10, right: 10, vocab: 10 };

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
  if (state.mode === 'vocab') {
    const meaning = _vocabMeanings[state.currentIndex] || '';
    const meaningEl = document.getElementById('vocab-meaning');
    meaningEl.innerHTML = '';
    const label = document.createElement('span');
    label.className = 'vocab-label';
    label.textContent = 'meaning: ';
    meaningEl.appendChild(label);
    meaningEl.appendChild(document.createTextNode(meaning));
  }
}

const MAX_EXTRA = 15;
let _caretWordIndex = -1;
let _caretBlinkTimer = null;
let _kbErrorTimer = null;
let _vocabMeanings = [];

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
    charEl.textContent = word[i];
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
    // Mark chars the user never reached as missed
    wordEl.querySelectorAll('.char:not(.extra)').forEach((charEl, i) => {
      if (i >= typed.length) charEl.classList.add('missed');
    });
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

// Backspace on empty input → restore previous word, but only if that word
// had errors (Monkeytype default locks fully-correct words once submitted)
document.getElementById('typing-input').addEventListener('keydown', (e) => {
  if (e.key !== 'Backspace') return;
  const input = e.target;
  if (input.value !== '' || state.currentIndex === 0 || !state.wordStats.length) return;

  const prevStat = state.wordStats[state.wordStats.length - 1];
  if (countErrors(prevStat.typed, prevStat.word) === 0) return; // correct word locked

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

// ── WPM math (ported from Monkeytype) ─────────────────────────
// monkeytype: frontend/src/ts/utils/numbers.ts + utils/strings.ts
function calculateWpm(chars, durationSeconds) {
  if (durationSeconds <= 0) return 0;
  return chars / 5 / (durationSeconds / 60);
}

// Classify a typed word against its target into char buckets. A completed
// word earns net-WPM credit only when fully correct; the active/unfinished
// word (creditPartial) earns per-char credit for its correct prefix.
function countChars(inputWord, targetWord, creditPartial) {
  let allCorrect = 0, correctWord = 0, incorrect = 0, extra = 0;
  const wordCorrect = inputWord === targetWord;
  const wordPartiallyCorrect = targetWord.startsWith(inputWord);
  for (let i = 0; i < Math.max(inputWord.length, targetWord.length); i++) {
    const ic = inputWord[i], tc = targetWord[i];
    if (ic === tc) {
      if (tc === ' ' && !wordCorrect) extra++; else allCorrect++;
      if (wordCorrect || (creditPartial && wordPartiallyCorrect)) correctWord++;
    } else if (ic === undefined) {
      // missed char — no raw/net credit (Monkeytype counts it only for `missed`)
    } else if (tc === undefined ||
               (tc === ' ' && ic !== ' ' && !inputWord.includes(' '))) {
      extra++;
    } else {
      incorrect++;
    }
  }
  return { allCorrect, correctWord, incorrect, extra };
}

// Tally net (correct-word) and raw chars across all submitted words plus the
// active partial word still in the input (mid-word when a timed test ends).
function tallyChars() {
  let net = 0, raw = 0;
  state.wordStats.forEach(({ typed, word }) => {
    const c = countChars(typed + ' ', word + ' ', false);
    net += c.correctWord;
    raw += c.allCorrect + c.incorrect + c.extra;
  });
  const partial = (document.getElementById('typing-input').value || '').trim();
  if (partial && state.currentIndex < state.words.length) {
    const c = countChars(partial, state.words[state.currentIndex], true);
    net += c.correctWord;
    raw += c.allCorrect + c.incorrect + c.extra;
  }
  return { net, raw };
}

// ── Live WPM ──────────────────────────────────────────────────
function calcLiveWpm() {
  const elapsed = (performance.now() - state.roundStartTime) / 1000;
  if (elapsed < 1) return 0;
  return Math.round(calculateWpm(tallyChars().net, elapsed));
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
  // net WPM — only fully-correct words count (Monkeytype `correctWord` chars)
  return Math.round(calculateWpm(tallyChars().net, elapsedMinutes() * 60));
}

function calcRawWpm() {
  // raw WPM — all final-state chars typed (correct + incorrect + extra)
  return Math.round(calculateWpm(tallyChars().raw, elapsedMinutes() * 60));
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
      if (state.mode !== 'vocab') {
        getSimilarWords(s.word).forEach(w => {
          weights[w] = Math.min((weights[w] || 1) + 1, 10);
        });
      }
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
  const headings = { chars: 'weak chars', left: 'weak chars (left hand)', right: 'weak chars (right hand)', vocab: 'weak vocab' };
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

document.getElementById('vocab-cancel-btn').addEventListener('click', () => {
  document.getElementById('vocab-panel').classList.remove('visible');
});
