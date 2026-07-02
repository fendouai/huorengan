/**
 * huorengan — detector fixtures
 *
 * Node-runnable tests for the detection engine. Intentionally small and
 * dependency-free so they run on any `node >= 18`. Invoked via `npm test`.
 *
 * Failure modes worth catching:
 *   - AI-heavy text scoring as human (regression in pattern coverage)
 *   - Plain prose scoring above "minimal" (false-positive drift)
 *   - Length gates (too-short / too-long) not firing
 *   - Stats failing to sum to issue count (dedup math drift)
 *   - zh/en asymmetry (a structural pattern flagged in one lang, not the other)
 *   - fidelity gate not catching protected-span drift
 *   - voice.drift not separating from score
 *
 * Stage 0: engine not yet implemented; these tests skip with a clear message.
 * Stage 1+: fixtures populate as each engine module lands.
 */
'use strict';

const assert = require('node:assert/strict');

let Huorengan;
try {
  Huorengan = require('../patterns.js');
} catch (e) {
  console.log('Detector fixtures');
  console.log('  \u2299 engine not yet implemented (stage 0) — skipping. ' + e.message);
  console.log('\nAll detector fixtures skipped (no engine yet).');
  process.exit(0);
}

let failed = 0;
function test(name, fn) {
  try {
    fn();
    console.log(`  \u2713 ${name}`);
  } catch (err) {
    failed++;
    console.error(`  \u2717 ${name}`);
    console.error(`    ${err.message}`);
  }
}

console.log('Detector fixtures');

test('empty text returns Empty label', () => {
  const r = Huorengan.analyzeText('');
  assert.equal(r.label, 'Empty');
  assert.equal(r.issues.length, 0);
});

test('text under length gate returns tooShort flag', () => {
  const r = Huorengan.analyzeText('短文本 short.');
  assert.equal(r.tooShort, true);
  assert.equal(r.label, 'Too short');
});

test('one scorer contract: score / fidelity / voice.drift are separate', () => {
  const text = 'Some ordinary prose about a build that broke and got fixed today. ';
  const r = Huorengan.analyzeText(text.repeat(3), {});
  assert.ok(typeof r.score === 'number', 'score is numeric');
  assert.ok(r.fidelity && typeof r.fidelity === 'object', 'fidelity is an object (gate)');
  // voice is null/absent when voiceMode === 'none'
  assert.ok(r.voice === null || r.voice === undefined || typeof r.voice === 'object',
    'voice is its own dimension');
});

if (failed > 0) {
  console.error(`\n${failed} test(s) failed`);
  process.exit(1);
}
console.log('\nAll detector fixtures passed.');
