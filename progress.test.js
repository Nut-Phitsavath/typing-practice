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
  assert.deepEqual(p.cleanSaved({ keys: { a: { n: 'x' }, b: { n: 2, ms: 9, miss: 0 }, '\u00e9': { n: 1, ms: 1, miss: 0 } } }).keys, { b: { n: 2, ms: 9, miss: 0 } });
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

test('every number and symbol key turns up in a figure that can be typed', () => {
  for (const key of p.FIGURE_KEYS) {
    for (let i = 0; i < 20; i++) {
      const f = p.figureWith(key);
      assert.ok(f.includes(key), `${f} should have ${key}`);
      assert.ok([...f].every(c => /[a-z]/i.test(c) || p.FIGURE_KEYS.includes(c)), f);
    }
  }
});

test('numbers and symbols are ranked among themselves, not against letters', () => {
  const keys = {};
  const stroke = (chars, ms) => { for (const c of chars) for (let i = 0; i < 10; i++) p.addStroke(keys, c, ms, false); };
  stroke('abcdefghi', 200); stroke('q', 400);
  stroke('12345678', 500); stroke('9', 900);
  assert.deepEqual(p.weakestKeys(keys).slice(0, 2).sort(), ['9', 'q']);
  assert.deepEqual(Object.keys(p.cleanSaved({ keys: { 7: { n: 1, ms: 1, miss: 0 }, '"': { n: 1, ms: 1, miss: 0 }, A: { n: 1, ms: 1, miss: 0 }, '\u00e9': { n: 1, ms: 1, miss: 0 } } }).keys), ['7', '"']);
});

test('a lesson on numbers and symbols uses them, alone or beside letters', () => {
  for (const focus of [['7'], ['7', '"', 'r']]) {
    const words = p.lessonWords(focus, ['rat', 'tree', 'dog'], 30);
    assert.equal(words.length, 30);
    assert.ok(words.every(w => focus.some(k => w.includes(k))), words.join(' '));
  }
});

test('typing time adds up within a day, and days in a row are counted', () => {
  const at = (d, h = 12) => new Date(2026, 1, d, h);
  let day = p.addTime(null, 40, at(27));
  day = p.addTime(day, 50, at(27, 23));
  assert.deepEqual(day, { date: '2026-02-27', seconds: 90, run: 1 });
  day = p.addTime(day, 30, at(28, 0));
  day = p.addTime(day, 700, new Date(2026, 2, 1));
  assert.deepEqual(day, { date: '2026-03-01', seconds: 700, run: 3 });
  assert.equal(p.dayNote(day, new Date(2026, 2, 1)), '12 min today, 3 days running');
  assert.equal(p.dayNote(day, new Date(2026, 2, 2)), 'Nothing typed today yet, 3 days running');
  assert.equal(p.dayNote(day, new Date(2026, 2, 3)), 'Nothing typed today yet');
  assert.equal(p.addTime(day, 5, new Date(2026, 2, 3)).run, 1);
  assert.equal(p.dayNote({ date: '2026-03-01', seconds: 20, run: 1 }, new Date(2026, 2, 1)), 'Under a minute today');
  assert.equal(p.dayNote(null), '');
  assert.deepEqual(p.cleanSaved({ day }).day, day);
  for (const bad of [5, {}, { date: 'x', seconds: 1, run: 1 }, { date: '2026-03-01', seconds: -1, run: 1 }]) assert.equal(p.cleanSaved({ day: bad }).day, null);
});

test('a backup comes back as it was, and other files are refused', () => {
  const round = { t: 1, mode: 'words', value: 25, wpm: 60, raw: 60, acc: 100, con: 90 };
  const saved = p.cleanSaved({ log: [round], ownAt: 3, weights: { the: 4 } });
  const vocab = [{ word: 'lucid', meaning: 'clear: very' }];
  assert.deepEqual(p.readBackup(p.makeBackup(saved, 'Some text', vocab)), { saved, ownText: 'Some text', vocab });
  assert.deepEqual(p.readBackup(p.makeBackup(saved, '', [])), { saved, ownText: '', vocab: [] });
  for (const bad of ['', 'hello', '[]', 'null', '{"log":[]}', '{"app":"typingPractice"}']) assert.ok(p.readBackup(bad).error, bad);
  // Hand-edited files are cleaned the same way as saved data
  const odd = p.readBackup(JSON.stringify({ app: 'typingPractice', saved: { log: ['x', round], ownAt: 3 }, ownText: 5, vocab: [null, { word: 'ad hoc', meaning: 'x' }, vocab[0]] }));
  assert.deepEqual([odd.saved.log, odd.ownText, odd.vocab], [[round], '', vocab]);
});

test('words to practise come back three times each, never twice in a row', () => {
  for (let i = 0; i < 200; i++) {
    const list = p.repeatWords(['a', 'b', 'c'].slice(0, 2 + i % 2));
    for (const w of new Set(list)) assert.equal(list.filter(x => x === w).length, 3);
    assert.ok(list.every((w, at) => w !== list[at - 1]), list.join(' '));
  }
  assert.deepEqual(p.repeatWords(['a']), ['a', 'a', 'a']);
  assert.equal(p.repeatWords([...'abcdefghijklmno']).length, 30, 'ten words at most');
});

test('every sentence and quote can be typed on the drawn keyboard, and quotes name their author', () => {
  const { SENTENCES, QUOTES } = require('./sentences.js');
  for (const text of [...SENTENCES, ...QUOTES.map(q => q[0])]) {
    assert.ok([...text].every(c => c === ' ' || /[a-z]/i.test(c) || p.FIGURE_KEYS.includes(c)), text);
    assert.ok(!/ {2}|^ | $/.test(text), text);
  }
  assert.ok(QUOTES.every(q => q.length === 2 && q[1]));
});
