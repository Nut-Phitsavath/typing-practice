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

// ── Weighted random selection (without replacement within a round) ──
function selectWords(count) {
  let pool = [...new Set(WORDS)]; // deduplicate on each call
  const result = [];
  for (let i = 0; i < count; i++) {
    if (pool.length === 0) pool = [...new Set(WORDS)]; // refill when exhausted
    const totalWeight = pool.reduce((sum, w) => sum + (weights[w] || 1), 0);
    let rand = Math.random() * totalWeight;
    let selectedIdx = pool.length - 1;
    for (let j = 0; j < pool.length; j++) {
      rand -= (weights[pool[j]] || 1);
      if (rand <= 0) { selectedIdx = j; break; }
    }
    result.push(pool[selectedIdx]);
    pool.splice(selectedIdx, 1);
  }
  return result;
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
  const now = performance.now();
  state = {
    mode,
    value,
    words: selectWords(mode === 'words' ? value : Math.ceil(value / 60 * 300)),
    currentIndex: 0,
    wordStartTime: now,
    roundStartTime: now,
    timerInterval: null,
    timeLeft: mode === 'time' ? value : null,
    wordStats: [],
    roundEnded: false,
  };
  renderWords();
  showScreen('screen-typing');
  document.getElementById('typing-input').value = '';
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
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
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

// ── Word display ──────────────────────────────────────────────
function renderWords() {
  const display = document.getElementById('words-display');
  display.style.transform = 'translateY(0)';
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
  document.querySelectorAll('#words-display .word').forEach((el, i) => {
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
  display.style.transform = `translateY(-${el.offsetTop}px)`;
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
  if (state.currentIndex >= state.words.length) return;

  setCurrentWord();
  updateCurrentWord('');
  scrollWordsDisplay();
  state.wordStartTime = performance.now();
}

function handleInput(e) {
  const typed = e.target.value;
  if (typed.includes(' ')) {
    const word = typed.trim();
    e.target.value = '';
    if (word.length > 0) advanceWord(word);
    return;
  }
  updateCurrentWord(typed);
}

document.getElementById('typing-input').addEventListener('input', handleInput);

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

function calcAvgWordTime() {
  if (state.wordStats.length === 0) return 0;
  return state.wordStats.reduce((sum, s) => sum + s.timeMs, 0) / state.wordStats.length;
}

function getWeakWords() {
  if (state.wordStats.length === 0) return [];
  const avgTime = calcAvgWordTime();
  return [...new Set(
    state.wordStats
      .filter(s => s.errors > 0 || s.timeMs > avgTime * 1.5)
      .map(s => s.word)
  )];
}

function updateWeights() {
  if (state.wordStats.length === 0) return;
  const avgTime = calcAvgWordTime();
  state.wordStats.forEach(s => {
    if (s.errors > 0 || s.timeMs > avgTime * 1.5) {
      weights[s.word] = Math.min((weights[s.word] || 1) + 2, 10);
    }
  });
}

function showResults(wpm, acc, weakWords) {
  document.getElementById('result-wpm').textContent = wpm;
  document.getElementById('result-acc').textContent = acc + '%';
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
