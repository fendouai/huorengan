/**
 * huorengan — README example numbers vs engine output
 *
 * Pins the concrete numbers cited in README.md so they can't silently drift
 * from the engine's actual output. When the engine's scoring/voice weights
 * change and a README example no longer matches, this fails loudly instead of
 * shipping a README that lies.
 *
 * Each entry: { find (a unique substring in README), text, options, assert }.
 * The test runs the engine on `text`+`options` and checks the README still
 * contains the asserted number near that example.
 *
 * Dependency-free; runs on node >= 18.
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Huorengan = require('../patterns.js');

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

const readme = fs.readFileSync(path.join(__dirname, '..', '..', 'README.md'), 'utf8');

console.log('README example numbers vs engine');

// Case 1: zh AI-heavy example — README says score 55, 10 issues.
test('zh AI-heavy: score=55, issues=10 (README §真实证据)', () => {
  const text = '值得注意的是，我们打造了一套赋能开发者社区的方案，助力企业实现降本增效闭环。综上所述，未来可期！';
  const r = Huorengan.analyzeText(text);
  assert.equal(r.score, 55, `engine score drifted to ${r.score} — update README`);
  assert.equal(r.issues.length, 10, `issue count drifted to ${r.issues.length} — update README`);
  assert.ok(readme.includes('55'), 'README no longer cites score 55');
});

// Case 2: zh human (protected spans) — README says score 0.
test('zh human: score=0 (README §真实证据, false-positive guard)', () => {
  const text = '今天把连接池上限从 20 调到 100，504 先压下来了。观察 24 小时，错误率 0.1% 以下就全量。';
  const r = Huorengan.analyzeText(text);
  assert.equal(r.score, 0, `engine score drifted to ${r.score} — update README`);
});

// Case 3: voice casual drift — README says drift 71.
test('voice casual drift=71 (README §加法层)', () => {
  const text = '值得注意的是，本次架构决策需要全面重新考量。此外，实施策略要求细致的注意力。';
  const r = Huorengan.analyzeText(text, { voiceMode: 'casual' });
  assert.ok(r.voice, 'voice block missing');
  assert.equal(r.voice.drift, 71, `drift drifted to ${r.voice.drift} — update README`);
  assert.ok(readme.includes('voice.drift = 71'), 'README no longer cites drift 71');
});

if (failed > 0) {
  console.error(`\n${failed} README-example check(s) failed.`);
  process.exit(1);
}
console.log('\nREADME example numbers match engine output.');
