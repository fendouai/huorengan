/**
 * huorengan — bilingual symmetry test (huorengan-specific)
 *
 * The two parent projects split along a language line: avoid-ai-writing is
 * English-only, shuorenhua is Chinese-first. huorengan unifies them, which
 * creates a new failure mode neither has: a structural pattern that exists in
 * BOTH languages (binary contrast, summary closer, false agency, three-list)
 * could be implemented in one language and forgotten in the other.
 *
 * This test catches that asymmetry. For each cross-lingual structural type, the
 * same kind of input in zh and en should both produce a hit (or both not).
 *
 * Stage 0: engine not yet implemented; skips with a clear message.
 */
'use strict';

const assert = require('node:assert/strict');

let Huorengan;
try {
  Huorengan = require('../patterns.js');
} catch (e) {
  console.log('Bilingual symmetry');
  console.log('  \u2299 engine not yet implemented (stage 0) — skipping. ' + e.message);
  console.log('\nBilingual symmetry skipped (no engine yet).');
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

console.log('Bilingual symmetry');

// Cross-lingual structural patterns that MUST be detected in both languages.
// Each pair is the same anti-pattern in zh and en. Filled in Stage 2.
const CROSS_LINGUAL = [
  // { type: 'binary-contrast', zh: '这不是技术问题，而是管理问题。', en: "It's not about the code, it's about the culture." },
  // { type: 'summary-closer', zh: '综上所述，方案表现优异。', en: 'In conclusion, this approach excels.' },
];

for (const { type, zh, en } of CROSS_LINGUAL) {
  test(`${type} flags in both zh and en`, () => {
    const zhTypes = new Set(Huorengan.analyzeText(zh).issues.map((i) => i.type));
    const enTypes = new Set(Huorengan.analyzeText(en).issues.map((i) => i.type));
    assert.ok(zhTypes.has(type), `${type} not flagged in zh`);
    assert.ok(enTypes.has(type), `${type} not flagged in en`);
  });
}

if (failed > 0) {
  console.error(`\n${failed} symmetry check(s) failed.`);
  process.exit(1);
}
console.log('\nBilingual symmetry holds.');
