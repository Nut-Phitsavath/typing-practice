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
