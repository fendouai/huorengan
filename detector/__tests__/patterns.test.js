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
  const r = Huorengan.analyzeText('Short unscorable snippet.');
  assert.equal(r.tooShort, true);
  assert.equal(r.label, 'Too short');
});

test('one scorer contract: score is numeric and computed', () => {
  const text = 'Some ordinary prose about a build that broke and got fixed today. ';
  const r = Huorengan.analyzeText(text.repeat(3), {});
  assert.ok(typeof r.score === 'number', 'score is numeric');
  // fidelity (stage 2) and voice.drift (stage 4) are separate dimensions;
  // their presence is asserted in their respective stage's tests.
});

test('AI-heavy text scores high (English regression baseline)', () => {
  const text = [
    "In today's ever-evolving landscape, we delve into the intricate",
    'tapestry of innovation. This seamless, robust paradigm showcases a',
    'comprehensive framework. Moreover, it truly is a game-changer.',
    'Furthermore, this pivotal moment underscores how we navigate the',
    'complexities of modern AI.',
  ].join(' ');
  const r = Huorengan.analyzeText(text);
  assert.ok(r.score >= 60, `expected score >= 60, got ${r.score}`);
  assert.ok(['Strong AI signals', 'Heavy AI patterns'].includes(r.label), `got label: ${r.label}`);
});

test('plain human bug-report stays low (false-positive guard)', () => {
  const text = [
    'The build broke again this morning. Rolled back the auth refactor',
    'and tests pass now. Still need to figure out why the token refresh',
    'path hits a 401 for users on Safari but not Firefox — probably a',
    'cookie scope issue but I want to confirm before shipping a fix.',
  ].join(' ');
  const r = Huorengan.analyzeText(text);
  assert.ok(r.score <= 20, `expected score <= 20, got ${r.score}`);
  assert.ok(['HUMAN_ONLY', 'MIXED'].includes(r.document_classification),
    `human prose got ${r.document_classification}`);
});

test('stats fields sum to issues length', () => {
  const text = [
    "In today's landscape of innovation, we leverage seamless paradigms",
    'to harness the power of transformation. It is important to note',
    'that experts believe this is pivotal. Let me think step by step.',
  ].join(' ');
  const r = Huorengan.analyzeText(text);
  const sum = r.stats.tier1Count + r.stats.tier2Count + r.stats.tier3Count + r.stats.patternCount;
  assert.equal(sum, r.issues.length, `stats sum (${sum}) != issues (${r.issues.length})`);
});

test('em-dash detector ignores CLI flags like --save-dev', () => {
  const text = 'Run npm install --save-dev and then npm run build --no-verify --silent. Takes about ten seconds on this machine. The package is installed into node_modules directly after the install command completes successfully.';
  const r = Huorengan.analyzeText(text);
  const emDashIssues = r.issues.filter((i) => i.type === 'em-dash');
  assert.equal(emDashIssues.length, 0, 'CLI flags should not count as em dashes');
});

if (failed > 0) {
  console.error(`\n${failed} test(s) failed`);
  process.exit(1);
}
console.log('\nAll detector fixtures passed.');
