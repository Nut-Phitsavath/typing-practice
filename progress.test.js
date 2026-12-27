const test = require('node:test');
const assert = require('node:assert/strict');
const p = require('./progress.js');

test('broken or old saved data becomes safe defaults', () => {
  for (const raw of [null, 5, 'x', [], { log: 'no', weights: [], settings: 1 }]) {
    const s = p.cleanSaved(raw);
    assert.deepEqual(s.settings, { adaptive: true, sound: true, strict: false, race: true });
    assert.deepEqual(s.log, []);
    assert.deepEqual(s.weights, {});
  }
  const s = p.cleanSaved({ weights: { a: 99, b: 'x', c: 0 }, values: { words: 1e9, time: 60 }, log: [{ mode: 'words' }] });
  assert.deepEqual([s.weights, s.values, s.log], [{ a: 10 }, { time: 60 }, []]);
});

test('best compares only the same mode and length, and the log stays bounded', () => {
  const r = (mode, value, wpm) => ({ t: 1, mode, value, wpm, raw: wpm, acc: 100, con: 90 });
  const log = [r('words', 25, 60), r('words', 25, 72), r('words', 10, 99)];
  assert.equal(p.bestFor(log, 'words', 25), 72);
  assert.equal(p.bestFor(log, 'time', 30), null);
  let long = [];
  for (let i = 0; i < p.MAX_LOG + 5; i++) long = p.addRound(long, r('words', 25, i));
  assert.equal(long.length, p.MAX_LOG);
  assert.equal(long.at(-1).wpm, p.MAX_LOG + 4);
});

test('weights fade unless met this round', () => {
  const w = { the: 5, and: 5, of: 1.05 };
  p.fadeWeights(w, new Set(['the']));
  assert.equal(w.the, 5);
  assert.ok(w.and < 5 && w.and > 4);
  assert.ok(!('of' in w));
});

test('vocab lines: one word, colon, meaning; the rest are handed back', () => {
  assert.deepEqual(p.parseVocab('Lucid: clear: very\n\nad hoc: for this\nnothing\n'), {
    entries: [{ word: 'lucid', meaning: 'clear: very' }], bad: ['ad hoc: for this', 'nothing'],
  });
});

test('phone punctuation is made plain', () => {
  assert.equal(p.plainPunctuation('\u201cdon\u2019t\u201d \u2014'), '"don\'t" -');
});

test('the hardest keys come from slowness and misses, once enough keys are known', () => {
  const keys = {};
  for (const c of 'abcdefghijkl') for (let i = 0; i < 10; i++) p.addStroke(keys, c, c === 'd' ? 400 : 200, c === 'h' && i < 4);
  assert.deepEqual(p.weakestKeys(keys).slice(0, 2).sort(), ['d', 'h']);
  assert.deepEqual(p.weakestKeys({ a: keys.a, d: keys.d }), []);
  for (let i = 0; i < 1000; i++) p.addStroke(keys, 'd', 100, false);
  assert.ok(keys.d.n <= 200 && keys.d.ms / keys.d.n < 110, 'recent typing wins');
  assert.deepEqual(p.cleanSaved({ keys: { a: { n: 'x' }, b: { n: 2, ms: 9, miss: 0 }, '<': { n: 1, ms: 1, miss: 0 } } }).keys, { b: { n: 2, ms: 9, miss: 0 } });
});

test('a lesson has the asked length and every item uses a practised key', () => {
  for (const count of [1, 10, 40]) {
    const words = p.lessonWords(['r', 't'], ['rat', 'tree', 'cat', 'dog'], count);
    assert.equal(words.length, count);
    assert.ok(words.every(w => /[rt]/.test(w)), words.join(' '));
  }
});

test('own text is tidied, and text that cannot be typed says why', () => {
  assert.equal(p.prepareText('  \u201cHi\u201d\n\n caf\u00e9\u2026 ').text, '"Hi" caf\u00e9...');
  assert.match(p.prepareText(' \n').error, /first/);
  assert.match(p.prepareText('hello \u0eaa\u0eb0').error, /Latin/);
  assert.match(p.prepareText('a'.repeat(50001)).error, /50,000/);
});
