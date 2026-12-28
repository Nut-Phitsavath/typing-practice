'use strict';

// ── Words ─────────────────────────────────────────────────────
const WORDS = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'it', 'for', 'not', 'on', 'with', 'he',
  'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so', 'up', 'out',
  'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like', 'time', 'no',
  'just', 'him', 'know', 'take', 'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them',
  'see', 'other', 'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
  'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way', 'even', 'new',
  'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us', 'great', 'between', 'need',
  'large', 'often', 'hand', 'high', 'place', 'hold', 'turn', 'face', 'water', 'long', 'both',
  'show', 'feel', 'house', 'still', 'move', 'live', 'world', 'school', 'never', 'below', 'above',
  'while', 'might', 'found', 'much', 'ask', 'point', 'play', 'number', 'together', 'food', 'keep',
  'child', 'begin', 'walk', 'example', 'paper', 'group', 'always', 'music', 'those', 'book',
  'letter', 'until', 'river', 'car', 'feet', 'care', 'second', 'enough', 'plain', 'young', 'ready',
  'ever', 'red', 'list', 'talk', 'bird', 'soon', 'body', 'dog', 'family', 'leave', 'song', 'door',
  'black', 'open', 'seem', 'carry', 'hear', 'stop', 'without', 'later', 'miss', 'idea', 'eat',
  'watch', 'farm', 'lead', 'light', 'voice', 'power', 'town', 'fine', 'drive', 'front', 'teach',
  'week', 'final', 'gave', 'green', 'quick', 'warm', 'free', 'minute', 'strong', 'special',
  'behind', 'clear', 'produce', 'fact', 'street', 'nothing', 'course', 'stay', 'wheel', 'full',
  'blue', 'object', 'decide', 'deep', 'moon', 'island', 'system', 'busy', 'record', 'boat',
  'common', 'gold', 'possible', 'plane', 'stand', 'own', 'page', 'answer', 'grow', 'study', 'learn',
  'plant', 'cover', 'sun', 'state', 'eye', 'last', 'real', 'few', 'north', 'white', 'almost',
  'mountain', 'cut', 'sometimes', 'being', 'life', 'true', 'every', 'near', 'add', 'country',
  'tree', 'start', 'city', 'earth', 'thought', 'head', 'under', 'story', 'left', 'close',
  'something', 'next', 'hard', 'run', 'important', 'side', 'mile', 'night', 'sea', 'began', 'took',
  'four', 'once', 'late', 'far', 'indian', 'girl', 'let', 'simple', 'got', 'along', 'grew', 'able',
  'across', 'age', 'ago', 'air', 'allow', 'alone', 'already', 'among', 'animal', 'appear', 'area',
  'arm', 'around', 'arrive', 'art', 'baby', 'ball', 'bank', 'base', 'bear', 'beat', 'bed',
  'believe', 'best', 'better', 'beyond', 'bit', 'blood', 'board', 'bottom', 'box', 'boy', 'bread',
  'break', 'bridge', 'bright', 'bring', 'brother', 'brown', 'build', 'burn', 'bus', 'business',
  'buy', 'cake', 'call', 'calm', 'camera', 'captain', 'catch', 'cause', 'center', 'chair', 'chance',
  'change', 'check', 'choose', 'church', 'circle', 'class', 'clean', 'climb', 'clock', 'cloud',
  'coat', 'coffee', 'cold', 'collect', 'color', 'complete', 'contain', 'cook', 'cool', 'copper',
  'corner', 'cost', 'count', 'couple', 'cross', 'crowd', 'dance', 'danger', 'dark', 'daughter',
  'deal', 'dear', 'desk', 'dinner', 'discover', 'doctor', 'double', 'doubt', 'draw', 'dream',
  'dress', 'drink', 'drop', 'dry', 'dust', 'early', 'east', 'edge', 'egg', 'eight', 'engine',
  'enjoy', 'evening', 'expect', 'explain', 'fall', 'fast', 'father', 'field', 'fight', 'fill',
  'finger', 'finish', 'fire', 'fish', 'floor', 'flower', 'fly', 'follow', 'foot', 'forest',
  'forget', 'form', 'forward', 'fresh', 'friend', 'fruit', 'garden', 'gate', 'gather', 'gentle',
  'glass', 'grass', 'ground', 'guess', 'habit', 'half', 'hall', 'happen', 'happy', 'harbor',
  'heart', 'heavy', 'height', 'hello', 'hill', 'history', 'hope', 'horse', 'hour', 'hundred',
  'hurry', 'ice', 'inside', 'iron', 'journey', 'judge', 'jump', 'kitchen', 'knee', 'knock', 'lake',
  'lamp', 'language', 'laugh', 'leaf', 'leather', 'lesson', 'level', 'library', 'lift', 'listen',
  'lonely', 'lost', 'loud', 'lunch', 'machine', 'market', 'matter', 'measure', 'meet', 'memory',
  'message', 'metal', 'middle', 'milk', 'mirror', 'modern', 'moment', 'money', 'month', 'morning',
  'mother', 'mouth', 'narrow', 'nature', 'needle', 'neighbor', 'notice', 'ocean', 'office',
  'orange', 'order', 'outside', 'parent', 'party', 'path', 'pattern', 'pencil', 'perfect', 'person',
  'phone', 'piano', 'picture', 'piece', 'planet', 'plate', 'pocket', 'poem', 'pretty', 'print',
  'problem', 'promise', 'proud', 'pull', 'purple', 'push', 'quarter', 'question', 'quiet', 'radio',
  'reach', 'reason', 'receive', 'remember', 'repair', 'reply', 'ribbon', 'road', 'rough', 'round',
  'safe', 'sail', 'sample', 'season', 'secret', 'seven', 'shape', 'sharp', 'shelf', 'shoulder',
  'signal', 'silver', 'single', 'sister', 'size', 'skin', 'sleep', 'slow', 'smell', 'smile',
  'smooth', 'soft', 'soldier', 'spell', 'spring', 'square', 'station', 'steam', 'stone', 'storm',
  'strange', 'stream', 'summer', 'surprise', 'table', 'teacher', 'thick', 'thin', 'thousand',
  'thread', 'throw', 'thunder', 'ticket', 'tired', 'tomorrow', 'touch', 'travel', 'triangle',
  'trouble', 'twelve', 'twenty', 'umbrella', 'valley', 'village', 'visitor', 'wagon', 'wander',
  'weather', 'whisper', 'whistle', 'window', 'winter', 'wonder', 'writer', 'yellow', 'yesterday',
];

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

const $ = id => document.getElementById(id);

// ── Saved progress ────────────────────────────────────────────
const SAVE_KEY = 'typingPractice';

function loadSaved() {
  try { return cleanSaved(JSON.parse(localStorage.getItem(SAVE_KEY))); }
  catch { return cleanSaved(null); }
}

const saved = loadSaved();
let { adaptive: adaptiveEnabled, sound: soundEnabled, strict: strictEnabled, race: raceEnabled } = saved.settings;

// Adaptive memory: words, first letters, and letter pairs that went badly (1 to 10)
const { weights, charWeights, bigramWeights, keys: keyStats } = saved;

function save() {
  saved.settings = { adaptive: adaptiveEnabled, sound: soundEnabled, strict: strictEnabled, race: raceEnabled };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(saved)); }
  catch { /* private window or full storage: practice still works, it just is not kept */ }
}

// ── Modes ─────────────────────────────────────────────────────
const ALPHABET   = 'abcdefghijklmnopqrstuvwxyz'.split('');
const LEFT_HAND  = 'qwertasdfgzxcvb'.split('');
const RIGHT_HAND = 'yuiophjklnm'.split('');
const HAND_MODES = new Set(['chars', 'left', 'right', 'figures']);
const MODE_NAMES = { words: 'words', time: 'seconds', sentences: 'sentences', own: 'words of your text', blank: 'blank page', lesson: 'lesson words', chars: 'letter groups', left: 'left hand', right: 'right hand', vocab: 'vocab', figures: 'figures' };
const modeLastValue = { words: 25, time: 30, sentences: 3, own: 50, lesson: 20, chars: 20, left: 10, right: 10, vocab: 10, figures: 20, ...saved.values };

const roundName = (mode, value) => `${value} ${value === 1 && mode === 'sentences' ? 'sentence' : MODE_NAMES[mode] || mode}`;

function getVocabList() {
  try {
    const custom = JSON.parse(localStorage.getItem('vocabCustom') || '[]');
    // A space moves to the next word, so older entries with spaces cannot be typed
    return [...VOCAB_LIST, ...custom.filter(e => /^\S+$/.test(e.word))];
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

// ── Keyboard and typebars ─────────────────────────────────────
const KEYBOARD_ROWS = [
  { keys: '1234567890-='.split(''), offset: 0 },
  { keys: 'qwertyuiop[]'.split(''), offset: 0.5 },
  { keys: "asdfghjkl;'".split(''), offset: 0.75 },
  { keys: ['shift-left', ...'zxcvbnm,./'.split(''), 'shift-right'], offset: 0 },
];
const KEY_FINGER = {};
['1qaz', '2wsx', '3edc', '4rfv5tgb', '6yhn7ujm', '8ik,', '9ol.', "0p;/-'=[]"].forEach((keys, finger) => {
  for (const k of keys) KEY_FINGER[k] = finger;
});
const SHIFTED = { '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0', _: '-', '+': '=', '{': '[', '}': ']', '?': '/', '<': ',', '>': '.', ':': ';', '"': "'" };

/** The key that types a character, and whether it needs shift. */
function keyFor(char) {
  if (SHIFTED[char]) return { key: SHIFTED[char], shift: true };
  const key = char.toLowerCase();
  return { key, shift: key !== char };
}

const keyEls = {};
const typebars = {};

function buildKeyboard() {
  const addKey = (row, key, text, cls = '') => {
    const el = document.createElement('div');
    el.className = `kb-key ${cls}`;
    if (KEY_FINGER[key] !== undefined) el.dataset.finger = KEY_FINGER[key];
    el.textContent = text;
    keyEls[key] = el;
    // The slot holds the metal arm, so the arm stays put when the key goes down
    const slot = document.createElement('div');
    slot.className = 'kb-slot';
    slot.appendChild(el);
    row.appendChild(slot);
  };
  const addRow = offset => {
    const row = document.createElement('div');
    row.className = 'kb-row';
    row.style.paddingLeft = `calc(var(--u) * ${offset})`;
    $('keyboard-display').appendChild(row);
    return row;
  };
  KEYBOARD_ROWS.forEach(({ keys, offset }) => {
    const row = addRow(offset);
    keys.forEach(k => k.startsWith('shift') ? addKey(row, k, 'shift', 'kb-wide') : addKey(row, k, k));
  });
  addKey(addRow(0), ' ', '', 'kb-space');

  // One typebar per letter, fanned out left to right in keyboard order
  const order = [...ALPHABET].sort((a, b) => fanPosition(a) - fanPosition(b));
  order.forEach((c, i) => {
    const el = document.createElement('span');
    el.className = 'typebar';
    const angle = -72 + (144 * i) / (order.length - 1);
    el.style.transform = `rotate(${angle}deg)`;
    $('basket').appendChild(el);
    typebars[c] = { el, angle };
  });
}

function fanPosition(char) {
  for (const { keys, offset } of KEYBOARD_ROWS) if (keys.includes(char)) return keys.indexOf(char) + offset;
  return 0;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function ownWords() {
  try { return (localStorage.getItem('ownText') || '').split(' ').filter(Boolean); }
  catch { return []; }
}

const STARTER_KEYS = ['e', 't', 'a'];
const lessonFocus = () => { const weak = weakestKeys(keyStats); return weak.length ? weak : STARTER_KEYS; };
// Marks too small to read in a list, or that would look like part of the sentence
const KEY_NAMES = { ',': 'comma', '.': 'full stop', ';': 'semicolon', ':': 'colon', "'": 'apostrophe', '"': 'quote mark', '-': 'hyphen', _: 'underscore', '!': 'exclamation mark', '?': 'question mark' };
const keyName = key => KEY_NAMES[key] || key.toUpperCase();
const capital = s => s[0].toUpperCase() + s.slice(1);
const listKeys = keys => keys.map(keyName).join(', ').replace(/, ([^,]+)$/, ' and $1');

/** The key goes down and its typebar swings up to the paper. */
function strike(char) {
  if (reducedMotion.matches) return;
  const { key } = keyFor(char);
  keyEls[key]?.animate([{ transform: 'translateY(4px)' }, { transform: 'none' }], { duration: 130, easing: 'ease-out' });
  const bar = typebars[key] || typebars.g;
  if (key === ' ') return;
  const rest = `rotate(${bar.angle}deg)`;
  bar.el.animate([{ transform: rest }, { transform: 'rotate(0deg) scaleY(2.1)', offset: 0.35 }, { transform: rest }], { duration: 110 });
}

function updateKeyHighlight(nextChar) {
  document.querySelectorAll('.kb-active').forEach(k => k.classList.remove('kb-active'));
  if (!nextChar) return;
  const { key, shift } = keyFor(nextChar);
  keyEls[key]?.classList.add('kb-active');
  // Shift belongs to the hand that is not typing the letter
  if (shift) keyEls[KEY_FINGER[key] <= 3 ? 'shift-right' : 'shift-left'].classList.add('kb-active');
}

buildKeyboard();

// ── Choosing what to type ─────────────────────────────────────
function selectWords(count) {
  let pool = [...WORDS];
  const result = [];
  for (let i = 0; i < count; i++) {
    if (pool.length === 0) pool = [...WORDS]; // refill when exhausted
    const wt = w => adaptiveEnabled ? (weights[w] || 1) : 1;
    let rand = Math.random() * pool.reduce((sum, w) => sum + wt(w), 0);
    let picked = pool.length - 1;
    for (let j = 0; j < pool.length; j++) {
      rand -= wt(pool[j]);
      if (rand <= 0) { picked = j; break; }
    }
    result.push(pool[picked]);
    pool.splice(picked, 1);
  }
  return result;
}

/** Each word with who wrote it, or '' for the plain sentences. */
function selectSentences(count) {
  const pool = [...SENTENCES.map(text => [text, '']), ...QUOTES];
  const result = [];
  while (result.length < count && pool.length) {
    result.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return result.flatMap(([text, author]) => text.split(' ').map(word => ({ word, author })));
}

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

function selectFigures(count) {
  return Array.from({ length: count }, () => figureWith(weightedCharPick(null, FIGURE_KEYS)));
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
let state = { mode: null, value: null, words: [], currentIndex: 0, timerInterval: null, wordStats: [] };
let _vocabMeanings = [];
let _authors = []; // sentences mode, one per word

const modeBtns = [...document.querySelectorAll('.tab-btn')];

function highlightLastMode() {
  modeBtns.forEach((btn, i) => {
    const on = btn.dataset.mode === state.mode;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on);
    if (on) {
      // Five names each side of the dial and one below; the pointer turns to the lit one
      const angle = i < 5 ? -132 + i * 21 : i < 10 ? 48 + (i - 5) * 21 : 180;
      $('pointer').style.transform = `rotate(${angle}deg)`;
      // Phones show the names in a swipe row; scrollIntoView would also move the page
      const row = $('mode-toolbar');
      if (row.scrollWidth > row.clientWidth) row.scrollLeft = btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2;
    }
  });
  document.querySelectorAll('.value-set').forEach(vs => vs.classList.toggle('active', vs.dataset.mode === state.mode));
  let preset = false;
  document.querySelectorAll('.mode-btn[data-value]').forEach(btn => {
    const on = btn.dataset.mode === state.mode && parseInt(btn.dataset.value, 10) === state.value;
    if (on) preset = true;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on);
  });
  document.querySelectorAll('.custom-trigger').forEach(btn => {
    const own = btn.dataset.mode === state.mode && !preset;
    btn.classList.toggle('active', own);
    btn.textContent = own ? state.value : 'other';
  });
}

function showScreen(name) { document.body.dataset.screen = name; }

function focusPaper() { $(state.mode === 'blank' ? 'writing' : 'typing-input').focus({ preventScroll: true }); }

function startRound(mode, value, focus = lessonFocus(), again = null) {
  clearInterval(state.timerInterval);
  if (!again) { modeLastValue[mode] = value; saved.mode = mode; }
  if (mode === 'blank') { save(); openBlank(); return; }
  saved.values = { ...modeLastValue };
  save();

  // Meanings are kept beside the words, in the same order
  let words, ownFrom = 0;
  _vocabMeanings = [];
  if (again) words = again.words;
  else if (mode === 'vocab') {
    const picked = selectVocabWords(value);
    words = picked.map(e => e.word);
    _vocabMeanings = picked.map(e => e.meaning);
  } else if (mode === 'own') {
    const all = ownWords();
    ownFrom = saved.ownAt < all.length ? saved.ownAt : 0;
    words = all.slice(ownFrom, ownFrom + value);
  } else if (mode === 'lesson') words = lessonWords(focus, WORDS, value);
  else if (mode === 'sentences') {
    const picked = selectSentences(value);
    words = picked.map(e => e.word);
    _authors = picked.map(e => e.author);
  }
  else if (mode === 'figures') words = selectFigures(value);
  else if (mode === 'chars') words = generateCharWords(value, ALPHABET);
  else if (mode === 'left') words = generateCharWords(value, LEFT_HAND);
  else if (mode === 'right') words = generateCharWords(value, RIGHT_HAND);
  else words = selectWords(mode === 'words' ? value : Math.ceil(value / 60 * 300));

  state = {
    mode, value, words,
    currentIndex: 0,
    started: false, // the clock waits for the first key
    wordStartTime: 0,
    roundStartTime: 0,
    timerInterval: null,
    wordStats: [],
    roundEnded: false,
    correctKeystrokes: 0,
    totalKeystrokes: 0,
    prevInputLen: 0,
    typed: '', // the current word so far
    keysDown: 0, // since the last input event
    charErrors: {},
    bigramErrors: {},
    ownFrom,
    back: again?.back,
    focus,
    rival: bestFor(saved.log, mode, mode === 'own' ? words.length : value), // speed to race, or null
    rivalWord: 0,
    lastKeyAt: 0,
    strokes: {}, // this round only, to compare with the saved average
  };
  $('typing-input').value = '';
  $('live-wpm').textContent = '';
  $('timer-display').textContent = mode === 'time' ? `${value} s left`
    : again ? 'The words you missed or typed slowly'
    : mode === 'lesson' ? `Lesson: ${listKeys(focus)}`
    : mode === 'own' ? `Words ${ownFrom + 1} to ${ownFrom + words.length} of ${ownWords().length}`
    : roundName(mode, value);
  $('timer-display').style.display = mode === 'vocab' ? 'none' : '';
  $('vocab-meaning').classList.toggle('visible', mode === 'vocab');
  showScreen('typing');
  highlightLastMode();
  document.querySelectorAll('.kb-key[data-finger]').forEach(k => {
    k.classList.toggle('kb-dim', (mode === 'left' && k.dataset.finger >= 4) || (mode === 'right' && k.dataset.finger <= 3));
  });
  renderWords();
  $('paper').classList.remove('feed');
  void $('paper').offsetHeight;
  $('paper').classList.add('feed');
  renderDesk();
  focusPaper();
  updateHint();
}

/** The page just typed is pulled out of the roller as the next one feeds in. */
function pullPage() {
  if (reducedMotion.matches || document.body.dataset.screen !== 'results') return;
  playPaper();
  const old = $('paper').cloneNode(true);
  old.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
  old.className = 'pulled';
  old.setAttribute('aria-hidden', 'true');
  old.inert = true;
  $('carriage').prepend(old);
  old.animate([{ transform: 'none' }, { transform: 'translate(-30%, -115%) rotate(-9deg)' }], { duration: 420, easing: 'cubic-bezier(.5, 0, .8, .4)' })
    .finished.finally(() => old.remove());
}

/** After practising missed words, the next page goes back to the round they came from. */
function nextPage(mode = state.back?.mode ?? state.mode, value = state.back?.value ?? state.value, focus) {
  pullPage();
  startRound(mode, value, focus);
}

/** The words just missed, straight away. Not a mode of its own: it is not on the dial, raced or put in the log. */
function practiseAgain() {
  const words = repeatWords(getWeakWords());
  const back = state.back || { mode: state.mode, value: state.value };
  pullPage();
  startRound('again', words.length, undefined, { words, back });
}

/** The two things lying on the desk: finished pages, and the lesson worth doing next. */
function renderDesk() {
  const last = saved.log.at(-1);
  $('progress-btn').dataset.pages = Math.min(saved.log.length, 3);
  $('pile-speed').textContent = last ? `${last.wpm} wpm` : '';
  $('pile-note').textContent = last ? `${last.acc}% right on your last page, ${roundName(last.mode, last.value)}` : 'Finished pages land here';
  const weak = weakestKeys(keyStats);
  $('pile-day').textContent = dayNote(saved.day);
  $('lesson-keys').textContent = (weak.length ? weak : STARTER_KEYS).join(' ').toUpperCase();
  $('lesson-note').textContent = weak.length ? 'Your hardest keys right now' : 'A starter, until your own hard keys show up';
}

function beginClock() {
  const now = performance.now();
  state.started = true;
  state.roundStartTime = state.wordStartTime = now;
  if (state.mode === 'time' || state.rival) state.timerInterval = setInterval(tick, 100);
}

// Below this a word was only boosted for looking like a missed one, so it is not marked
const WEAK_FROM = 2.5;

function isWordWeak(word) {
  if (!adaptiveEnabled) return false;
  if (!HAND_MODES.has(state.mode)) return (weights[weightKey(word)] || 1) >= WEAK_FROM;
  return [...word].some((c, i) =>
    (charWeights[c] || 1) >= WEAK_FROM || (i > 0 && (bigramWeights[word[i - 1] + c] || 1) >= WEAK_FROM));
}

/** "Lisbon." and "lisbon" are the same word to practise. */
function weightKey(word) {
  return state.mode === 'sentences' || state.mode === 'again' ? word.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '') : word;
}

// ── Desk controls ─────────────────────────────────────────────
function wireSwitch(id, get, set) {
  const el = $(id);
  el.setAttribute('aria-checked', get());
  el.addEventListener('click', () => {
    set(!get());
    el.setAttribute('aria-checked', get());
    playClick();
    save();
  });
}
wireSwitch('adaptive-toggle', () => adaptiveEnabled, v => {
  adaptiveEnabled = v;
  state.words.forEach((word, i) => wordEl(i)?.classList.toggle('weak', isWordWeak(word)));
});
wireSwitch('sound-toggle', () => soundEnabled, v => { soundEnabled = v; });
wireSwitch('strict-toggle', () => strictEnabled, v => { strictEnabled = v; });
wireSwitch('race-toggle', () => raceEnabled, v => { raceEnabled = v; moveRival(); updateLiveWpm(); });

function chooseMode(mode) {
  if (mode === state.mode && !state.roundEnded) { focusPaper(); return; } // keep the round going
  if (mode === 'own' && !ownWords().length) { openOwn(); return; }
  playClick();
  startRound(mode, modeLastValue[mode]);
}
modeBtns.forEach(btn => btn.addEventListener('click', () => chooseMode(btn.dataset.mode)));
$('dial').addEventListener('click', () => {
  const i = modeBtns.findIndex(b => b.dataset.mode === state.mode);
  let next = modeBtns[(i + 1) % modeBtns.length].dataset.mode;
  if (next === 'own' && !ownWords().length) next = 'lesson'; // turning the dial should not open a window
  chooseMode(next);
});

document.querySelectorAll('.mode-btn[data-value]').forEach(btn => btn.addEventListener('click', () => {
  playClick();
  startRound(btn.dataset.mode, parseInt(btn.dataset.value, 10));
}));

document.querySelectorAll('.custom-trigger').forEach(trigger => {
  const input = trigger.nextElementSibling;
  const close = () => {
    input.classList.remove('visible');
    input.value = '';
    trigger.style.display = '';
  };
  trigger.addEventListener('click', () => {
    trigger.style.display = 'none';
    input.classList.add('visible');
    input.focus();
  });
  input.addEventListener('keydown', e => {
    e.stopPropagation(); // Escape here closes the box, it does not restart the round
    if (e.key === 'Escape') { close(); focusPaper(); }
    if (e.key !== 'Enter') return;
    const val = Math.min(parseInt(input.value, 10), Number(input.max));
    if (val > 0) startRound(trigger.dataset.mode, val);
  });
  input.addEventListener('blur', close);
});

document.addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return;
  const at = document.activeElement;
  if (state.mode === 'blank') {
    if (at === document.body && e.key.length === 1) focusPaper();
    return;
  }
  const onControl = at.matches('button, input:not(#typing-input), textarea, select');
  updateHint(e.getModifierState('CapsLock'));
  if (e.key === 'Escape' || (e.key === 'Tab' && !e.shiftKey && !onControl) ||
      (e.key === 'Enter' && state.roundEnded && !onControl)) {
    e.preventDefault();
    nextPage();
  } else if (e.key.length === 1 && !onControl && !state.roundEnded) {
    focusPaper(); // typing anywhere lands on the paper
  }
});

// ── Hint: only when something stops the next key from working ─
let _capsOn = false;
function updateHint(caps = _capsOn) {
  _capsOn = caps;
  const typing = document.body.dataset.screen === 'typing' && !document.querySelector('dialog[open]');
  $('hint').textContent = !typing ? ''
    : caps && state.mode !== 'sentences' ? 'Caps lock is on'
    : document.activeElement !== $('typing-input') ? 'Tap the paper to type'
    : '';
}
$('typing-input').addEventListener('focus', () => updateHint());
$('typing-input').addEventListener('blur', () => updateHint());
$('screen-typing').addEventListener('click', focusPaper);

// ── Words on the paper ────────────────────────────────────────
const wordEl = i => $('words-display').children[i];

function renderWords() {
  const display = $('words-display');
  display.style.transform = '';
  display.replaceChildren(...state.words.map(word => {
    const el = document.createElement('span');
    el.className = 'word';
    el.classList.toggle('weak', isWordWeak(word));
    for (const c of word) {
      const ch = document.createElement('span');
      ch.className = 'char';
      ch.textContent = c;
      el.appendChild(ch);
    }
    return el;
  }));
  moveRival();
  showMeaning();
  updateCurrentWord('');
}

function showMeaning() {
  if (state.mode === 'vocab') $('vocab-meaning').textContent = _vocabMeanings[state.currentIndex] || '';
  if (state.mode === 'sentences') $('timer-display').textContent = _authors[state.currentIndex] || roundName(state.mode, state.value);
}

const MAX_EXTRA = 15;
let _kbErrorTimer = null;

function clearKeyError() {
  clearTimeout(_kbErrorTimer);
  document.querySelectorAll('.kb-error').forEach(k => k.classList.remove('kb-error'));
}

function flashKeyError(char) {
  clearKeyError();
  keyEls[keyFor(char).key]?.classList.add('kb-error');
  _kbErrorTimer = setTimeout(clearKeyError, 300);
}

function updateCurrentWord(typed) {
  state.typed = typed;
  const el = wordEl(state.currentIndex);
  if (!el) return;
  const word = state.words[state.currentIndex];
  el.querySelectorAll('.extra').forEach(x => x.remove());
  [...el.children].forEach((ch, i) => {
    ch.className = 'char';
    if (i >= typed.length) return;
    ch.classList.add(typed[i] === word[i] ? 'correct' : 'incorrect');
    ch.dataset.typed = typed[i];
  });
  for (const c of typed.slice(word.length, word.length + MAX_EXTRA)) {
    const ch = document.createElement('span');
    ch.className = 'char incorrect extra';
    ch.textContent = c;
    el.appendChild(ch);
  }
  placeCaret(typed);
  updateKeyHighlight(typed.length < word.length ? word[typed.length] : ' ');
}

/** Marks the next letter, and moves the carriage a little left with it. */
function placeCaret(typed) {
  const el = wordEl(state.currentIndex);
  if (!el) return;
  const past = typed.length >= el.children.length;
  const ch = past ? el.lastElementChild : el.children[typed.length];
  // Layout offsets, not screen boxes: the carriage and the lines may be mid-move
  const x = el.offsetLeft + ch.offsetLeft + (past ? ch.offsetWidth : 0);
  const caret = $('caret');
  caret.style.width = `${ch.offsetWidth}px`;
  caret.style.height = `${ch.offsetHeight * 0.78}px`;
  caret.style.transform = `translate(${x}px, ${$('words-container').offsetTop + el.offsetTop + ch.offsetTop - scrollFor(el) + ch.offsetHeight * 0.08}px)`;
  if (!reducedMotion.matches) moveCarriage(x / $('words-display').offsetWidth);
}

/** 0 is the start of a line, 1 its end. */
function moveCarriage(part) {
  const swing = Math.min(30, (document.documentElement.clientWidth - $('carriage').offsetWidth) / 2 - 16);
  if (swing > 0) $('carriage').style.transform = `translateX(${swing - 2 * swing * part}px)`;
}

/** Two finished lines stay in view on a full sheet, one on a phone. */
function scrollFor(el) {
  const line = parseFloat(getComputedStyle($('words-display')).lineHeight);
  const lines = Math.round($('words-container').offsetHeight / line);
  return Math.max(0, el.offsetTop - line * (lines > 4 ? 2 : 1));
}

function scrollWordsDisplay() {
  const el = wordEl(state.currentIndex);
  if (el) $('words-display').style.transform = `translateY(-${scrollFor(el)}px)`;
}

function refit() {
  scrollWordsDisplay();
  if (!state.roundEnded) placeCaret($('typing-input').value);
}
window.addEventListener('resize', refit);
document.fonts.ready.then(refit);

// ── Input ─────────────────────────────────────────────────────
function countErrors(typed, word) {
  let errors = 0;
  for (let i = 0; i < word.length; i++) {
    if ((typed[i] || '') !== word[i]) errors++;
  }
  return errors;
}

function advanceWord(typed) {
  const word = state.words[state.currentIndex];
  const el = wordEl(state.currentIndex);
  const now = performance.now();
  state.wordStats.push({ word, typed, timeMs: now - state.wordStartTime });
  [...el.children].slice(typed.length).forEach(ch => ch.classList.add('missed'));
  el.classList.toggle('wrong', typed !== word);
  $('typing-input').value = '';
  state.prevInputLen = 0;
  state.currentIndex++;
  updateLiveWpm();
  if (state.currentIndex >= state.words.length) { endRound(); return; }

  if (wordEl(state.currentIndex).offsetTop > el.offsetTop) carriageReturn();
  showMeaning();
  scrollWordsDisplay();
  updateCurrentWord('');
  state.wordStartTime = now;
}

function carriageReturn() {
  playReturn();
  if (reducedMotion.matches) return;
  const c = $('carriage');
  c.classList.add('returning');
  setTimeout(() => c.classList.remove('returning'), 320);
  $('lever').animate([{ transform: 'rotate(-24deg)' }, { transform: 'rotate(14deg)', offset: 0.4 }, { transform: 'rotate(-24deg)' }], { duration: 320 });
}

// macOS can put a word it remembers into the emptied box. A phone's keyboard may enter whole words.
const keyboardOnly = window.matchMedia('(pointer: fine)');

function handleInput(e) {
  const input = e.target;
  const keys = state.keysDown;
  state.keysDown = 0;
  if (keyboardOnly.matches && input.value.length - state.typed.length > Math.max(1, keys)) {
    input.value = state.typed;
    return;
  }
  if (state.roundEnded) { input.value = ''; return; }
  const word = state.words[state.currentIndex];
  let typed = plainPunctuation(input.value);
  if (typed.trim() === '' && typed !== '') { input.value = ''; return; } // a space before any letter does nothing
  if (!state.started && typed) beginClock();

  const wantsNext = typed.includes(' ');
  typed = typed.trim().split(' ')[0].slice(0, word.length + MAX_EXTRA);
  if (input.value !== typed) input.value = typed;

  for (let i = state.prevInputLen; i < typed.length; i++) {
    state.totalKeystrokes++;
    if (typed[i] === word[i]) { state.correctKeystrokes++; continue; }
    flashKeyError(typed[i]);
    if (i >= word.length) continue;
    state.charErrors[word[i]] = (state.charErrors[word[i]] || 0) + 1;
    if (i > 0) {
      const pair = word[i - 1] + word[i];
      state.bigramErrors[pair] = (state.bigramErrors[pair] || 0) + 1;
    }
  }
  const grew = typed.length > state.prevInputLen;
  const at = performance.now();
  const key = word[typed.length - 1];
  // One letter at a time, and not after a pause: a phone's whole-word guess says nothing about a key
  if (typed.length === state.prevInputLen + 1 && isTimed(key) && state.lastKeyAt && at - state.lastKeyAt < 2000) {
    addStroke(state.strokes, key, at - state.lastKeyAt, typed.at(-1) !== word[typed.length - 1]);
  }
  state.lastKeyAt = at;
  state.prevInputLen = typed.length;
  const last = wantsNext ? ' ' : typed.at(-1);
  if (wantsNext || grew) { strike(last); playKey(last === ' ' ? 'space' : typed.at(-1) === word[typed.length - 1] ? 'key' : 'error'); }

  const onLast = state.mode !== 'time' && state.currentIndex === state.words.length - 1;
  updateCurrentWord(typed);
  if (strictEnabled && typed !== word) {
    if (wantsNext) shake(wordEl(state.currentIndex));
    return;
  }
  if (wantsNext || (onLast && typed.length >= word.length)) advanceWord(typed);
}

function shake(el) {
  el.classList.remove('shake');
  void el.offsetHeight;
  el.classList.add('shake');
}

document.addEventListener('keydown', e => {
  if (e.key.length === 1 || e.key === 'Dead') state.keysDown++;
}, true);
$('typing-input').addEventListener('input', handleInput);
$('typing-input').addEventListener('paste', e => e.preventDefault());

// Backspace at the start of a word goes back to the last one, if it had a mistake
$('typing-input').addEventListener('keydown', e => {
  if (e.key !== 'Backspace' || e.target.value !== '' || state.roundEnded) return;
  const prev = state.wordStats.at(-1);
  if (!prev || prev.typed === prev.word) return;
  e.preventDefault();
  state.wordStats.pop();
  state.currentIndex--;
  e.target.value = prev.typed;
  state.prevInputLen = prev.typed.length;
  showMeaning();
  scrollWordsDisplay();
  updateCurrentWord(prev.typed);
  state.wordStartTime = performance.now() - prev.timeMs;
});

// ── Sound: all made here, no audio files ──────────────────────
let _audioCtx = null;

function withAudio(play) {
  if (!soundEnabled) return;
  try {
    _audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (_audioCtx.state === 'suspended') _audioCtx.resume();
    play(_audioCtx, _audioCtx.currentTime);
  } catch { /* audio not available */ }
}

function noise(ctx, at, length, freq, volume) {
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 4;
  const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
  src.buffer = buf;
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  filter.Q.value = 0.8;
  gain.gain.value = volume;
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(at);
}

function tone(ctx, at, from, to, length, volume) {
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length);
}

function playKey(kind) {
  withAudio((ctx, now) => {
    const wobble = 0.9 + Math.random() * 0.2; // no two strikes sound the same
    if (kind === 'space') { noise(ctx, now, 0.03, 900 * wobble, 0.35); tone(ctx, now, 130, 70, 0.05, 0.1); return; }
    noise(ctx, now, 0.02, (kind === 'error' ? 1100 : 2600) * wobble, 0.5);
    noise(ctx, now + 0.012, 0.035, 1500 * wobble, 0.22);
    tone(ctx, now, 190 * wobble, 80, 0.04, 0.09);
  });
}

function playClick() {
  withAudio((ctx, now) => { noise(ctx, now, 0.015, 1900, 0.4); noise(ctx, now + 0.03, 0.02, 800, 0.35); });
}

function playPaper() {
  withAudio((ctx, now) => { for (let i = 0; i < 9; i++) noise(ctx, now + i * 0.022, 0.03, 2200 + i * 260, 0.13); });
}

/** Bell, then the ratchet, then the carriage hitting its stop. */
function playReturn() {
  withAudio((ctx, now) => {
    tone(ctx, now, 2350, 2340, 0.7, 0.05);
    tone(ctx, now, 4720, 4700, 0.35, 0.02);
    for (let i = 0; i < 7; i++) noise(ctx, now + 0.08 + i * 0.028, 0.012, 3200, 0.14);
    noise(ctx, now + 0.31, 0.05, 700, 0.5);
  });
}

// ── Clock ─────────────────────────────────────────────────────
function tick() {
  moveRival();
  updateLiveWpm();
  if (state.mode !== 'time') return;
  const left = state.value - (performance.now() - state.roundStartTime) / 1000;
  $('timer-display').textContent = `${Math.max(0, Math.ceil(left))} s left`;
  if (left <= 0) endRound();
}

// ── Race: a marker moving along the page at this round's best speed ─
const rivalEl = document.createElement('span');
rivalEl.id = 'rival';

function moveRival() {
  const on = raceEnabled && state.rival && !state.roundEnded;
  if (!on) { rivalEl.remove(); return; }
  if (!rivalEl.isConnected) $('words-container').append(rivalEl);
  const seconds = state.started ? (performance.now() - state.roundStartTime) / 1000 : 0;
  let letters = (state.rival * 5 * seconds) / 60;
  let i = 0;
  while (i < state.words.length - 1 && letters > state.words[i].length) letters -= state.words[i++].length + 1;
  state.rivalWord = i;
  const el = wordEl(i);
  const width = el.firstElementChild.offsetWidth;
  const line = wordEl(state.currentIndex) || el;
  // Whole letters, like a typebar: it steps rather than glides
  const x = el.offsetLeft + Math.max(0, Math.min(Math.floor(letters), state.words[i].length)) * width;
  rivalEl.style.width = `${width}px`;
  rivalEl.style.transform = `translate(${x}px, ${el.offsetTop + el.offsetHeight - scrollFor(line)}px)`;
}

function raceNote() {
  if (!raceEnabled || !state.rival) return '';
  const gap = state.currentIndex - state.rivalWord;
  return gap === 0 ? ', level with your best' : `, ${Math.abs(gap)} ${Math.abs(gap) === 1 ? 'word' : 'words'} ${gap > 0 ? 'ahead' : 'behind'}`;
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

function updateLiveWpm() {
  const seconds = (performance.now() - state.roundStartTime) / 1000;
  const wpm = seconds < 1 ? 0 : Math.round(calculateWpm(tallyChars().net, seconds));
  $('live-wpm').textContent = wpm > 0 && state.mode !== 'vocab' ? `${wpm} wpm${raceNote()}` : '';
}

// ── Results ───────────────────────────────────────────────────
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
      .filter(s => s.typed !== s.word || slow.has(s.word))
      .sort((a, b) => (b.typed !== b.word) - (a.typed !== a.word)) // missed before slow: only ten are practised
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
  (state.mode === 'figures' ? FIGURE_KEYS : ALPHABET).forEach(ch => {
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
  const prefix2 = word.slice(0, 2);
  const suffix2 = word.slice(-2);
  const trigrams = new Set();
  for (let i = 0; i <= word.length - 3; i++) {
    trigrams.add(word.slice(i, i + 3));
  }
  return WORDS.filter(w => {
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
  const slow = slowestWords();
  const met = new Set();
  const boost = (w, by) => { weights[w] = Math.min((weights[w] || 1) + by, 10); met.add(w); };
  state.wordStats.forEach(s => {
    const key = weightKey(s.word);
    met.add(key);
    if (countErrors(s.typed, s.word) > 0 || slow.has(s.word)) {
      boost(key, 2);
      if (state.mode !== 'vocab') getSimilarWords(key).forEach(w => boost(w, 1));
    } else if (weights[key] > 1) {
      weights[key] = Math.max(1, weights[key] - 1);
    }
  });
  fadeWeights(weights, met);
}

const average = (keys, focus) => {
  const met = focus.map(k => keys[k]).filter(Boolean);
  const n = met.reduce((t, k) => t + k.n, 0);
  return n < 8 ? null : met.reduce((t, k) => t + k.ms, 0) / n;
};

/** Must run before this round's strokes join the saved ones: see endRound. */
function lessonNote() {
  const did = `You practised ${listKeys(state.focus)}.`;
  if (!state.focusBefore || !state.focusNow) return did;
  const change = Math.round((1 - state.focusNow / state.focusBefore) * 100);
  return change >= 3 ? `${did} They came ${change}% quicker than your usual.`
    : change <= -3 ? `${did} They came ${-change}% slower than your usual.`
    : `${did} They came at your usual speed.`;
}

/** The machine types the report: each line appears left to right, with the keys heard. */
function typeReport() {
  if (reducedMotion.matches) return;
  let at = 60;
  $('report').querySelectorAll('h2, #report-note, #results-stats div, h3, #weak-words-list').forEach(line => {
    const steps = Math.min(30, Math.max(8, line.textContent.length));
    const time = steps * 7;
    line.animate([{ clipPath: 'inset(-10% 100% -10% 0)' }, { clipPath: 'inset(-10% 0 -10% 0)' }], { duration: time, delay: at, easing: `steps(${steps})`, fill: 'backwards' });
    at += time + 25;
  });
  const round = state;
  for (let t = 60; t < at; t += 62) setTimeout(() => { if (state === round) playKey('key'); }, t);
  setTimeout(() => { if (state === round) playReturn(); }, at);
}

function showResults(round, best) {
  const { wpm, raw, acc, con } = round;
  $('report-title').textContent = `${wpm} words a minute`;
  const same = roundName(round.mode, round.value);
  $('report-note').textContent =
    state.mode === 'lesson' ? lessonNote()
    : state.mode === 'again' ? `${state.wordStats.filter(s => s.typed === s.word).length} of ${state.words.length} right. This speed is not kept.`
    : best === null ? `First time with ${same}. This is the speed to beat.`
    : wpm > best ? `Your best for ${same}, up from ${best}.`
    : wpm === best ? `Level with your best for ${same}.`
    : `Your best for ${same} is ${best}.`;
  $('result-raw').textContent = raw;
  $('result-acc').textContent = `${acc}%`;
  $('result-con').textContent = `${con}%`;
  const letters = HAND_MODES.has(state.mode);
  const focus = lessonFocus();
  $('report-lesson-btn').textContent = `Practise ${listKeys(focus)}`;
  document.querySelector('.weak-words-heading').textContent = state.mode === 'figures' ? 'Keys to practise' : letters ? 'Letters to practise' : 'Slowest and missed words';
  const weak = letters ? getWeakChars() : getWeakWords();
  $('again-btn').hidden = letters || !weak.length;
  $('weak-words-list').replaceChildren(...(weak.length ? weak : ['None this time.']).map(w => {
    const tag = document.createElement('span');
    if (weak.length) tag.className = 'weak-word-tag';
    tag.textContent = w;
    return tag;
  }));
  showScreen('results');
  renderDesk();
  updateHint();
  typeReport();
  // The heading, not the button: a late space would press the button
  $('report-title').focus({ preventScroll: true });
}

function endRound() {
  if (state.roundEnded) return;
  state.roundEnded = true;
  moveRival();
  clearInterval(state.timerInterval);
  clearKeyError();
  updateKeyHighlight(null);
  if (state.totalKeystrokes === 0) { startRound(state.mode, state.value); return; }

  const seconds = state.mode === 'time' ? state.value : (performance.now() - state.roundStartTime) / 1000;
  const { net, raw } = tallyChars();
  const round = {
    t: Date.now(), mode: state.mode, value: state.value,
    wpm: Math.round(calculateWpm(net, seconds)),
    raw: Math.round(calculateWpm(raw, seconds)),
    acc: calcAcc(), con: calcConsistency(),
  };
  if (state.mode === 'own') round.value = state.words.length; // the last stretch may be shorter
  const best = bestFor(saved.log, round.mode, round.value);
  if (state.mode !== 'again') saved.log = addRound(saved.log, round);
  saved.day = addTime(saved.day, seconds);
  if (state.mode === 'own') {
    const to = state.ownFrom + state.words.length;
    saved.ownAt = to < ownWords().length ? to : 0;
  }
  state.focusBefore = average(keyStats, state.focus);
  state.focusNow = average(state.strokes, state.focus);
  for (const [k, v] of Object.entries(state.strokes)) {
    for (let i = 0; i < v.n; i++) addStroke(keyStats, k, v.ms / v.n, i < v.miss);
  }
  if (adaptiveEnabled && state.wordStats.length) {
    if (HAND_MODES.has(state.mode)) updateCharWeights(); else updateWeights();
  }
  save();
  showResults(round, best);
}

$('next-round-btn').addEventListener('click', () => nextPage());
$('again-btn').addEventListener('click', practiseAgain);
$('report-lesson-btn').addEventListener('click', () => nextPage('lesson', modeLastValue.lesson));
$('lesson-btn').addEventListener('click', () => nextPage('lesson', modeLastValue.lesson));

// ── Dialogs ───────────────────────────────────────────────────
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('[data-close]').addEventListener('click', () => d.close());
  d.addEventListener('close', () => { if (!state.roundEnded) focusPaper(); });
});

// ── Progress ──────────────────────────────────────────────────
const SVG = 'http://www.w3.org/2000/svg';
function svg(tag, attrs, text) {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text !== undefined) el.textContent = text;
  return el;
}
const shortDate = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

function renderProgress() {
  const { log } = saved;
  $('day-note').textContent = dayNote(saved.day);
  $('log-empty').hidden = log.length > 0;
  $('progress-body').hidden = $('log-clear-btn').hidden = $('backup-save-btn').hidden = log.length === 0;
  askBackup(null);
  $('log-clear-btn').classList.remove('sure');
  $('log-clear-btn').textContent = 'Erase rounds and weak spots';
  if (!log.length) return;

  // Speeds only compare within one kind of round, so the chart shows one kind at a time
  const counts = new Map();
  for (const r of log) counts.set(`${r.mode} ${r.value}`, (counts.get(`${r.mode} ${r.value}`) || 0) + 1);
  const select = $('progress-filter');
  const kept = counts.has(select.value) ? select.value : null;
  select.replaceChildren(...[...counts].sort((a, b) => b[1] - a[1]).map(([id, n]) => {
    const [mode, value] = id.split(' ');
    return new Option(`${roundName(mode, Number(value))} (${n})`, id);
  }));
  if (kept) select.value = kept;
  renderSpeed();
  renderKeyMap();
}

function renderSpeed() {
  const [mode, value] = $('progress-filter').value.split(' ');
  const rounds = saved.log.filter(r => r.mode === mode && r.value === Number(value));
  const speeds = rounds.map(r => r.wpm);
  const mean = list => Math.round(list.reduce((a, b) => a + b, 0) / list.length);
  $('speed-summary').textContent = rounds.length < 6
    ? `Best ${Math.max(...speeds)} wpm, average ${mean(speeds)} over ${rounds.length} ${rounds.length === 1 ? 'round' : 'rounds'}.`
    : `Best ${Math.max(...speeds)} wpm. Your last three average ${mean(speeds.slice(-3))}; your first three averaged ${mean(speeds.slice(0, 3))}.`;
  drawChart(rounds);
  $('log-table').tBodies[0].replaceChildren(...[...rounds].reverse().map(r => {
    const tr = document.createElement('tr');
    for (const text of [shortDate(r.t), `${r.wpm} wpm`, `${r.acc}%`]) tr.insertCell().textContent = text;
    return tr;
  }));
}

function drawChart(rounds) {
  const W = 460, H = 190, left = 34, right = 40, top = 14, bottom = 22;
  const speeds = rounds.map(r => r.wpm);
  const step = [5, 10, 20, 50, 100, 200, 500, 1000].find(s => (Math.max(...speeds) - Math.min(...speeds)) / s <= 3) || 2000;
  const lo = Math.floor(Math.min(...speeds) / step) * step;
  const hi = Math.max(lo + step, Math.ceil(Math.max(...speeds) / step) * step);
  const x = i => rounds.length === 1 ? (left + W - right) / 2 : left + (i * (W - left - right)) / (rounds.length - 1);
  const y = v => H - bottom - ((v - lo) / (hi - lo)) * (H - top - bottom);
  const chart = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', tabindex: 0, 'aria-label': `Speed over ${rounds.length} rounds. The table below has every value. Arrow keys step through the rounds.` });
  for (let v = lo; v <= hi; v += step) {
    chart.append(svg('line', { x1: left, x2: W - right, y1: y(v), y2: y(v), class: 'grid' }), svg('text', { x: left - 8, y: y(v) + 4, 'text-anchor': 'end' }, v));
  }
  chart.append(
    svg('text', { x: left, y: H - 4 }, shortDate(rounds[0].t)),
    svg('polyline', { points: speeds.map((v, i) => `${x(i)},${y(v)}`).join(' '), class: 'line' }));
  if (rounds.length > 1) chart.append(svg('text', { x: W - right, y: H - 4, 'text-anchor': 'end' }, shortDate(rounds.at(-1).t)));
  const last = rounds.length - 1;
  chart.append(svg('circle', { cx: x(last), cy: y(speeds[last]), r: 4.5, class: 'dot' }), svg('text', { x: x(last) + 10, y: y(speeds[last]) + 4, class: 'end' }, speeds[last]));

  const cross = svg('line', { y1: top, y2: H - bottom, class: 'cross' });
  const mark = svg('circle', { r: 5, class: 'dot' });
  const tip = document.createElement('div');
  tip.className = 'tip';
  let at = last;
  const show = i => {
    at = Math.max(0, Math.min(last, i));
    const r = rounds[at];
    cross.setAttribute('x1', x(at));
    cross.setAttribute('x2', x(at));
    mark.setAttribute('cx', x(at));
    mark.setAttribute('cy', y(r.wpm));
    const strong = document.createElement('b');
    strong.textContent = `${r.wpm} wpm`;
    tip.replaceChildren(strong, ` ${r.acc}%, ${shortDate(r.t)}`);
    tip.style.left = `${Math.min(78, Math.max(22, (x(at) / W) * 100))}%`;
    $('chart').classList.add('on');
  };
  const hide = () => $('chart').classList.remove('on');
  chart.addEventListener('pointermove', e => {
    const box = chart.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W;
    show(rounds.length === 1 ? 0 : Math.round(((px - left) / (W - left - right)) * last));
  });
  chart.addEventListener('pointerleave', hide);
  chart.addEventListener('focus', () => { if (chart.matches(':focus-visible')) show(last); });
  chart.addEventListener('blur', hide);
  chart.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    show(at + (e.key === 'ArrowLeft' ? -1 : 1));
  });
  chart.append(cross, mark);
  $('chart').replaceChildren(chart, tip);
}

function renderKeyMap() {
  const ranked = rankKeys(keyStats);
  const by = Object.fromEntries(ranked.map(k => [k.key, k]));
  const weak = weakestKeys(keyStats);
  $('keys-summary').textContent = weak.length
    ? `${capital(listKeys(weak))} cost you the most, counting speed and misses. Letters are compared with letters, the rest with the rest. Press any key to practise it.`
    : 'Not enough typing yet to compare your keys. A few more rounds will fill this in.';
  $('key-detail').textContent = '';
  $('key-map').replaceChildren(...['qwertyuiop', 'asdfghjkl', 'zxcvbnm', ...FIGURE_ROWS].map(chars => {
    const row = document.createElement('div');
    const times = ranked.filter(k => isLetter(k.key) === isLetter(chars[0])).map(k => k.ms);
    for (const c of chars) {
      const k = by[c];
      const btn = document.createElement('button');
      btn.textContent = c;
      if (k) btn.dataset.heat = Math.min(4, Math.floor((times.filter(t => t < k.ms).length / times.length) * 5));
      const name = capital(keyName(c));
      const detail = k ? `${name}: ${Math.round(k.ms)} ms to reach, missed ${Math.round(k.miss * 100)}% of the time` : `${name}: not typed enough yet`;
      btn.setAttribute('aria-label', `${detail}. Practise it`);
      const tell = () => { $('key-detail').textContent = detail; };
      btn.addEventListener('pointerenter', tell);
      btn.addEventListener('focus', tell);
      btn.addEventListener('click', () => { $('progress-dialog').close(); nextPage('lesson', modeLastValue.lesson, [c]); });
      row.append(btn);
    }
    return row;
  }));
}

$('progress-filter').addEventListener('change', renderSpeed);
function openProgress() { renderProgress(); $('progress-dialog').showModal(); }
$('progress-btn').addEventListener('click', openProgress);

$('log-clear-btn').addEventListener('click', e => {
  const btn = e.currentTarget;
  if (!btn.classList.contains('sure')) {
    btn.classList.add('sure');
    btn.textContent = `Erase all ${saved.log.length} rounds? This cannot be undone`;
    return;
  }
  saved.log = [];
  saved.day = null;
  for (const w of [weights, charWeights, bigramWeights, keyStats]) for (const k of Object.keys(w)) delete w[k];
  save();
  renderProgress();
  renderDesk();
});

// ── Progress as a file ────────────────────────────────────────
function download(name, text, type) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type }));
  link.download = `${name} ${new Date().toLocaleDateString('en-CA')}.${type === 'text/plain' ? 'txt' : 'json'}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

const countRounds = n => `${n} ${n === 1 ? 'round' : 'rounds'}`;
let _backup = null;

/** Shows what a chosen file would replace; nothing changes until "Replace it". */
function askBackup(backup, note = '') {
  _backup = backup;
  $('backup-note').textContent = note;
  $('backup-ask').hidden = !backup;
  if (note) $(backup ? 'backup-ask' : 'backup-note').scrollIntoView({ block: 'nearest' }); // the window scrolls on a phone
}

$('backup-save-btn').addEventListener('click', () => {
  const custom = getVocabList().slice(VOCAB_LIST.length);
  download('typing progress', makeBackup(saved, ownWords().join(' '), custom), 'application/json');
  askBackup(null, 'Saved to your downloads: rounds, key speeds, settings, your own text and vocab. The blank page is not in it.');
});
$('backup-load-btn').addEventListener('click', () => $('backup-file').click());
$('backup-file').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  const backup = readBackup(await file.text());
  e.target.value = ''; // so the same file can be chosen again
  if (backup.error) { askBackup(null, backup.error); return; }
  const parts = [countRounds(saved.log.length), 'key speeds', 'settings', backup.ownText && 'own text', backup.vocab.length && 'vocab list'].filter(Boolean);
  askBackup(backup, `This file has ${countRounds(backup.saved.log.length)}. It replaces the ${parts.join(', ').replace(/, ([^,]+)$/, ' and $1')} kept here. This cannot be undone.`);
  $('backup-keep-btn').focus();
});
$('backup-keep-btn').addEventListener('click', () => { askBackup(null, 'Nothing was changed.'); $('backup-load-btn').focus(); });
$('backup-replace-btn').addEventListener('click', () => {
  const { saved: next, ownText, vocab } = _backup;
  try {
    if (ownText) localStorage.setItem('ownText', ownText); else next.ownAt = saved.ownAt;
    if (vocab.length) localStorage.setItem('vocabCustom', JSON.stringify(vocab));
    localStorage.setItem(SAVE_KEY, JSON.stringify(next));
  } catch { askBackup(null, 'This browser would not save it. Private windows often block saving.'); return; }
  history.replaceState('loaded', ''); // survives the reload, to come back to this window
  location.reload();
});

// ── Blank page: no test, just a sheet to write on ─────────────
const writing = $('writing');

function openBlank() {
  state = { mode: 'blank', value: 0, words: [], wordStats: [], currentIndex: 0, timerInterval: null, roundEnded: false };
  moveRival();
  updateKeyHighlight(null);
  document.querySelectorAll('.kb-dim').forEach(k => k.classList.remove('kb-dim'));
  try { writing.value = localStorage.getItem('blankPage') || ''; } catch { /* starts empty */ }
  showScreen('writing');
  highlightLastMode();
  renderDesk();
  blankChanged();
  focusPaper();
  writing.setSelectionRange(writing.value.length, writing.value.length);
  writing.scrollTop = writing.scrollHeight;
  updateHint();
}

function blankChanged() {
  const count = writing.value.split(/\s+/).filter(Boolean).length;
  let kept = 'kept on this device';
  try { localStorage.setItem('blankPage', writing.value); }
  catch { kept = 'this browser is not keeping it, so save a copy'; }
  $('writing-note').textContent = count ? `${count} ${count === 1 ? 'word' : 'words'}, ${kept}` : 'Write anything. Nothing is timed or marked.';
  $('blank-save-btn').disabled = $('blank-print-btn').disabled = $('blank-new-btn').disabled = !writing.value;
  $('blank-new-btn').textContent = 'new page';
  $('blank-new-btn').classList.remove('sure');
  if (reducedMotion.matches) return;
  // Where the typing point is on its line, for the carriage
  const line = writing.value.slice(0, writing.selectionStart).split('\n').at(-1).length;
  const across = Math.max(1, Math.floor(writing.clientWidth / (parseFloat(getComputedStyle(writing).fontSize) * 0.6)));
  moveCarriage((line % across) / across);
}

let _blankColumn = 0;
writing.addEventListener('input', e => {
  const before = _blankColumn;
  blankChanged();
  _blankColumn = writing.value.slice(0, writing.selectionStart).split('\n').at(-1).length;
  if (e.inputType === 'insertLineBreak') { if (before) carriageReturn(); return; }
  const c = (e.data || '').at(-1);
  if (c) strike(plainPunctuation(c));
  playKey(!c || c === ' ' ? 'space' : 'key');
});

$('blank-save-btn').addEventListener('click', () => download('typed page', writing.value, 'text/plain'));
$('blank-print-btn').addEventListener('click', () => window.print());
// Also covers the browser's own print command
window.addEventListener('beforeprint', () => { $('print-sheet').textContent = state.mode === 'blank' ? writing.value : ''; });
$('blank-new-btn').addEventListener('click', e => {
  const btn = e.currentTarget;
  if (!btn.classList.contains('sure')) {
    btn.classList.add('sure');
    btn.textContent = 'erase this one?';
    return;
  }
  playPaper();
  writing.value = '';
  blankChanged();
  focusPaper();
});

// ── Your own text ─────────────────────────────────────────────
function openOwn() {
  $('own-textarea').value = ownWords().join(' ');
  $('own-error').textContent = '';
  $('own-dialog').showModal();
  $('own-textarea').focus();
}
$('own-btn').addEventListener('click', openOwn);
$('own-save-btn').addEventListener('click', () => {
  const { text, error } = prepareText($('own-textarea').value);
  if (error) { $('own-error').textContent = error; return; }
  try {
    if (text !== ownWords().join(' ')) saved.ownAt = 0;
    localStorage.setItem('ownText', text);
  } catch { $('own-error').textContent = 'This browser would not save the text. Private windows often block saving.'; return; }
  $('own-dialog').close();
  nextPage('own', modeLastValue.own);
});

// ── Vocab list ────────────────────────────────────────────────
$('vocab-panel-btn').addEventListener('click', () => {
  let custom = [];
  try { custom = JSON.parse(localStorage.getItem('vocabCustom') || '[]'); } catch { /* start empty */ }
  $('vocab-textarea').value = Array.isArray(custom) ? custom.map(e => `${e.word}: ${e.meaning}`).join('\n') : '';
  $('vocab-error').textContent = '';
  $('vocab-panel').showModal();
  $('vocab-textarea').focus();
});

$('vocab-save-btn').addEventListener('click', () => {
  const { entries, bad } = parseVocab($('vocab-textarea').value);
  if (bad.length) {
    $('vocab-error').textContent = `Not saved yet. Fix this line: "${bad[0]}". It needs one word, a colon, then the meaning.`;
    return;
  }
  try { localStorage.setItem('vocabCustom', JSON.stringify(entries)); }
  catch { $('vocab-error').textContent = 'This browser would not save the list. Private windows often block saving.'; return; }
  $('vocab-panel').close();
  startRound('vocab', modeLastValue.vocab);
});

// ── Start where the last visit ended ──────────────────────────
const firstMode = MODE_NAMES[saved.mode] && (saved.mode !== 'own' || ownWords().length) ? saved.mode : 'words';
startRound(firstMode, modeLastValue[firstMode]);
if (history.state === 'loaded') {
  history.replaceState(null, '');
  openProgress();
  askBackup(null, 'Your file is loaded.');
}
