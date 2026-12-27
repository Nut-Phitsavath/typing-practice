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

/** Per key: how often it was met, total milliseconds, and misses. */
function cleanKeys(raw) {
  const out = {};
  if (isObj(raw)) {
    for (const [k, v] of Object.entries(raw)) {
      if (/^[a-z]$/.test(k) && isObj(v) && v.n > 0 && [v.n, v.ms, v.miss].every(Number.isFinite)) {
        out[k] = { n: v.n, ms: v.ms, miss: v.miss };
      }
    }
  }
  return out;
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
    log: (Array.isArray(s.log) ? s.log : [])
      .filter(r => isObj(r) && typeof r.mode === 'string' && numbers.every(n => Number.isFinite(r[n])))
      .slice(-MAX_LOG),
  };
}

function addRound(log, round) {
  return [...log, round].slice(-MAX_LOG);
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

/** Every letter met often enough, hardest first. Score 1 is this typist's average key. */
function rankKeys(keys) {
  const known = Object.entries(keys).filter(([, k]) => k.n >= MIN_STROKES);
  const total = known.reduce((t, [, k]) => ({ n: t.n + k.n, ms: t.ms + k.ms }), { n: 0, ms: 0 });
  if (!total.ms) return [];
  const usual = total.ms / total.n;
  return known
    .map(([key, k]) => ({ key, ms: k.ms / k.n, miss: k.miss / k.n, score: k.ms / k.n / usual + 3 * k.miss / k.n }))
    .sort((a, b) => b.score - a.score);
}

/** The three hardest keys, once enough of the alphabet has been met to compare. */
function weakestKeys(keys) {
  const ranked = rankKeys(keys);
  return ranked.length < 10 ? [] : ranked.slice(0, 3).map(r => r.key);
}

/** A few warm-up groups on the keys alone, then real words that use them most. */
function lessonWords(focus, words, count, random = Math.random) {
  const pick = list => list[Math.floor(random() * list.length)];
  const warmUps = Math.min(4, Math.floor(count / 3));
  const out = [];
  for (let i = 0; i < warmUps; i++) {
    out.push(Array.from({ length: 5 }, (_, j) => pick(j % 2 ? [...'aeio'] : focus)).join(''));
  }
  const scored = words.map(w => ({ w, score: [...w].filter(c => focus.includes(c)).length / w.length })).filter(x => x.score > 0);
  let pool = [...scored];
  while (out.length < count && scored.length) {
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

if (typeof module !== 'undefined') {
  module.exports = { MAX_LOG, cleanSaved, addRound, bestFor, fadeWeights, parseVocab, plainPunctuation, addStroke, rankKeys, weakestKeys, lessonWords, prepareText };
}
