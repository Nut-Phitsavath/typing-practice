'use strict';
// Saved progress and text helpers. No DOM here, so progress.test.js can run it in Node.

const MAX_LOG = 200;

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);

function cleanWeights(raw) {
  const out = {};
  if (isObj(raw)) {
    for (const [k, v] of Object.entries(raw)) {
      if (Number.isFinite(v) && v > 1) out[k] = Math.min(v, 10);
    }
  }
  return out;
}

// Number row, the same row with shift, then the symbol keys without and with shift
const FIGURE_ROWS = ['1234567890', '!@#$%^&*()', "-=[];',./", '_+{}:"<>?'];
const FIGURE_KEYS = [...FIGURE_ROWS.join('')];
const isLetter = key => /^[a-z]$/.test(key);
/** Capitals are left out: their time is mostly the shift key, and would make the letter look slow. */
const isTimed = key => isLetter(key) || FIGURE_KEYS.includes(key);

/** Per key: how often it was met, total milliseconds, and misses. */
function cleanKeys(raw) {
  const out = {};
  if (isObj(raw)) {
    for (const [k, v] of Object.entries(raw)) {
      if (isTimed(k) && isObj(v) && v.n > 0 && [v.n, v.ms, v.miss].every(Number.isFinite)) {
        out[k] = { n: v.n, ms: v.ms, miss: v.miss };
      }
    }
  }
  return out;
}

/** Typing time on the last day used, and how many days in a row led up to it. */
function cleanDay(d) {
  return isObj(d) && /^\d{4}-\d\d-\d\d$/.test(d.date) && d.seconds >= 0 && Number.isFinite(d.seconds) && Number.isInteger(d.run) && d.run > 0
    ? { date: d.date, seconds: d.seconds, run: d.run } : null;
}

/** Turns whatever was in storage into a complete, safe object. */
function cleanSaved(raw) {
  const s = isObj(raw) ? raw : {};
  const set = isObj(s.settings) ? s.settings : {};
  const values = {};
  if (isObj(s.values)) {
    for (const [k, v] of Object.entries(s.values)) if (Number.isInteger(v) && v > 0 && v <= 600) values[k] = v;
  }
  const numbers = ['t', 'value', 'wpm', 'raw', 'acc', 'con'];
  return {
    settings: { adaptive: set.adaptive !== false, sound: set.sound !== false, strict: set.strict === true, race: set.race !== false },
    mode: typeof s.mode === 'string' ? s.mode : null,
    values,
    weights: cleanWeights(s.weights),
    charWeights: cleanWeights(s.charWeights),
    bigramWeights: cleanWeights(s.bigramWeights),
    keys: cleanKeys(s.keys),
    ownAt: Number.isInteger(s.ownAt) && s.ownAt > 0 ? s.ownAt : 0,
    day: cleanDay(s.day),
    log: (Array.isArray(s.log) ? s.log : [])
      .filter(r => isObj(r) && typeof r.mode === 'string' && numbers.every(n => Number.isFinite(r[n])))
      .slice(-MAX_LOG),
  };
}

function addRound(log, round) {
  return [...log, round].slice(-MAX_LOG);
}

/** The date where the typist is, `ago` days back. */
const dateOf = (now, ago = 0) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - ago).toLocaleDateString('en-CA');

function addTime(day, seconds, now = new Date()) {
  const date = dateOf(now);
  if (day?.date === date) return { ...day, seconds: day.seconds + seconds };
  return { date, seconds, run: day?.date === dateOf(now, 1) ? day.run + 1 : 1 };
}

function dayNote(day, now = new Date()) {
  if (!day) return '';
  const today = day.date === dateOf(now);
  const time = !today ? 'Nothing typed today yet' : day.seconds < 60 ? 'Under a minute today' : `${Math.round(day.seconds / 60)} min today`;
  return day.run > 1 && (today || day.date === dateOf(now, 1)) ? `${time}, ${day.run} days running` : time;
}

/** Best earlier speed for the same mode and length, or null. */
function bestFor(log, mode, value) {
  const same = log.filter(r => r.mode === mode && r.value === value);
  return same.length ? Math.max(...same.map(r => r.wpm)) : null;
}

/** Weights now outlive the page, so ones not met this round fade or they would all reach the cap. */
function fadeWeights(weights, met) {
  for (const k of Object.keys(weights)) {
    if (met.has(k)) continue;
    weights[k] = 1 + (weights[k] - 1) * 0.85;
    if (weights[k] < 1.1) delete weights[k];
  }
}

/** "word: meaning" lines. Lines that cannot be typed as one word come back in `bad`. */
function parseVocab(text) {
  const entries = [], bad = [];
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    const m = line.match(/^\s*([^\s:]+)\s*:\s*(\S.*)$/);
    if (m) entries.push({ word: m[1].toLowerCase(), meaning: m[2].trim() });
    else bad.push(line.trim());
  }
  return { entries, bad };
}

/** Phones type curly quotes and long dashes; the page shows straight ones. */
function plainPunctuation(s) {
  return s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-');
}

const KEY_MEMORY = 200;

/** Old strokes count half as much each time a key fills up, so the map follows recent typing. */
function addStroke(keys, key, ms, missed) {
  const k = keys[key] ??= { n: 0, ms: 0, miss: 0 };
  if (k.n >= KEY_MEMORY) { k.n /= 2; k.ms /= 2; k.miss /= 2; }
  k.n++;
  k.ms += ms;
  if (missed) k.miss++;
}

const MIN_STROKES = 8;

/**
 * Every key met often enough, hardest first. Score 1 is this typist's average key of the same kind:
 * numbers and symbols are slower for everyone, so against letters they would fill every lesson.
 */
function rankKeys(keys) {
  const known = Object.entries(keys).filter(([, k]) => k.n >= MIN_STROKES && k.ms > 0);
  return [known.filter(([key]) => isLetter(key)), known.filter(([key]) => !isLetter(key))].flatMap(kind => {
    const usual = kind.reduce((t, [, k]) => t + k.ms, 0) / kind.reduce((t, [, k]) => t + k.n, 0);
    return kind.map(([key, k]) => ({ key, ms: k.ms / k.n, miss: k.miss / k.n, score: k.ms / k.n / usual + 3 * k.miss / k.n }));
  }).sort((a, b) => b.score - a.score);
}

/** The three hardest keys, once enough keys have been met to compare. */
function weakestKeys(keys) {
  const ranked = rankKeys(keys);
  return ranked.length < 10 ? [] : ranked.slice(0, 3).map(r => r.key);
}

const NAMES = ['Lisbon', 'Okada', 'Carl', 'Monday', 'April', 'Greta', 'Vienna', 'Hugo', 'Friday', 'Kim', 'Zoe', 'Paris'];
const two = n => String(n).padStart(2, '0');
// n(a, b) is a whole number from a to b
const FIGURES = [
  n => `${n(1900, 2029)}`, n => `${n(1, 12)}:${two(n(0, 59))}`, n => `${n(1, 28)}/${n(1, 12)}`, n => `${n(1, 40)},${n(100, 999)}`,
  n => `$${n(1, 99)}.${two(n(0, 99))}`, n => `${n(2, 99)}%`, n => `#${n(1, 99)}`, n => `(${n(10, 999)})`, n => `${n(1, 9)}-${n(10, 30)}`,
  n => `+${n(10, 99)}`, n => `${n(2, 12)}*${n(2, 12)}`, n => `x=${n(1, 99)}`, n => `${n(2, 20)}^${n(2, 9)}`,
  n => `[${n(1, 99)}]`, n => `{${n(1, 99)}}`, n => `${n(1, 49)}<${n(50, 99)}`, n => `${n(50, 99)}>${n(1, 49)}`,
  n => `page_${n(1, 99)}`, () => 'Q&A', (n, name) => `@${name.toLowerCase()}`,
  (n, name) => `"${name}"`, (n, name) => `'${name}'`, (n, name) => `${name}'s`, (n, name) => `${name},`, (n, name) => `${name}.`,
  (n, name) => `${name};`, (n, name) => `${name}:`, (n, name) => `${name}?`, (n, name) => `${name}!`,
];

/** A number, price, time or quoted name that uses this key. Only for FIGURE_KEYS: no figure has any other. */
function figureWith(key, random = Math.random) {
  const n = (a, b) => a + Math.floor(random() * (b - a + 1));
  let figure;
  do figure = FIGURES[n(0, FIGURES.length - 1)](n, NAMES[n(0, NAMES.length - 1)]);
  while (!figure.includes(key));
  return figure;
}

/** A few warm-up groups on the keys alone, then real words and figures that use them most. */
function lessonWords(focus, words, count, random = Math.random) {
  const pick = list => list[Math.floor(random() * list.length)];
  const warmUps = Math.min(4, Math.floor(count / 3));
  const out = [];
  for (let i = 0; i < warmUps; i++) {
    out.push(Array.from({ length: 5 }, (_, j) => pick(j % 2 ? [...'aeio'] : focus)).join(''));
  }
  const scored = words.map(w => ({ w, score: [...w].filter(c => focus.includes(c)).length / w.length })).filter(x => x.score > 0);
  let pool = [...scored];
  while (out.length < count) {
    const key = pick(focus);
    if (!isLetter(key)) { out.push(figureWith(key, random)); continue; }
    if (!scored.length) break;
    if (!pool.length) pool = [...scored];
    let r = random() * pool.reduce((s, x) => s + x.score ** 2, 0);
    const at = pool.findIndex(x => (r -= x.score ** 2) <= 0);
    out.push(pool.splice(at < 0 ? pool.length - 1 : at, 1)[0].w);
  }
  return out;
}

const MAX_OWN = 50000;

/** Pasted text made typeable, or the reason it cannot be. */
function prepareText(raw) {
  const text = plainPunctuation(raw.normalize('NFC')).replace(/\u2026/g, '...').replace(/\s+/g, ' ').trim();
  if (!text) return { error: 'Paste or write something first.' };
  if (text.length > MAX_OWN) return { error: `That is ${text.length.toLocaleString('en')} characters. The most this can hold is ${MAX_OWN.toLocaleString('en')}.` };
  const odd = text.match(/[^\u0020-\u007e\u00a1-\u024f]/u);
  if (odd) return { error: `This can only use Latin letters for now. The first one it cannot type is "${odd[0]}".` };
  return { text };
}

/** Up to ten words, three times each in mixed order, never the same one twice in a row. */
function repeatWords(words, random = Math.random) {
  const out = [];
  for (let turn = 0; turn < 3; turn++) {
    const left = words.slice(0, 10);
    while (left.length) {
      const [word] = left.splice(Math.floor(random() * left.length), 1);
      // Only the first word of a turn can match the one before it: put it later in the turn
      if (word === out.at(-1) && left.length) { out.push(left.pop()); left.push(word); } else out.push(word);
    }
  }
  return out;
}

/** Everything worth keeping if this browser's data is cleared, as the text of a file. */
const makeBackup = (saved, ownText, vocab) => JSON.stringify({ app: 'typingPractice', saved, ownText, vocab });

/** A backup file made safe to store, or the reason it cannot be used. */
function readBackup(text) {
  let file;
  try { file = JSON.parse(text); } catch { /* not JSON: refused below */ }
  if (!isObj(file) || file.app !== 'typingPractice' || !isObj(file.saved)) return { error: 'That file was not saved from here, so nothing was changed.' };
  const lines = (Array.isArray(file.vocab) ? file.vocab : []).filter(isObj).map(e => `${e.word}: ${e.meaning}`);
  return {
    saved: cleanSaved(file.saved),
    ownText: typeof file.ownText === 'string' ? prepareText(file.ownText).text || '' : '',
    vocab: parseVocab(lines.join('\n')).entries,
  };
}

if (typeof module !== 'undefined') {
  module.exports = { MAX_LOG, cleanSaved, addRound, bestFor, fadeWeights, parseVocab, plainPunctuation, addStroke, rankKeys, weakestKeys, FIGURE_KEYS, figureWith, lessonWords, repeatWords, prepareText, addTime, dayNote, makeBackup, readBackup };
}
