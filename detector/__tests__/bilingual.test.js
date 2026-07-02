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

// Cross-lingual structural patterns. The SAME concept (a summary/conclusion
// closer) maps to DIFFERENT detector types in zh vs en — that's expected,
// because avoid-ai-writing classifies "in conclusion" as `transition` while
// shuorenhua classifies "综上所述" as a generic-conclusion. The symmetry
// contract is: the concept fires in BOTH languages, not that the type string
// matches. Each entry asserts both sides produce *some* issue.
const CROSS_LINGUAL_CONCEPTS = [
  {
    concept: 'summary/conclusion closer',
    zh: '综上所述，该方案在性能和安全性方面都表现优异。',
    en: 'In conclusion, this approach excels in performance, security, and maintainability across the board without compromise.',
  },
];

for (const { concept, zh, en } of CROSS_LINGUAL_CONCEPTS) {
  test(`"${concept}" fires in both zh and en`, () => {
    const zhIssues = Huorengan.analyzeText(zh).issues;
    const enIssues = Huorengan.analyzeText(en).issues;
    assert.ok(zhIssues.length > 0, `${concept}: no issues fired in zh`);
    assert.ok(enIssues.length > 0, `${concept}: no issues fired in en`);
  });
}

// Asymmetry guard: a Chinese-only translation-tone type must fire on zh and
// be absent on en (it has no English equivalent by design).
test('zh-only translation-tone type is zh-exclusive', () => {
  const zhPassive = Huorengan.analyzeText('系统被优化后，性能被显著提升，用户体验被大幅改善，整体被全面重构。');
  const zhTypes = new Set(zhPassive.issues.map((i) => i.type));
  assert.ok(zhTypes.has('zh-passive-stack'), 'zh-passive-stack should fire on Chinese passive stacking');
  // The same type should never appear on English text
  const enR = Huorengan.analyzeText('The system was optimized, performance was improved, and user experience was enhanced across the board.');
  const enTypes = new Set(enR.issues.map((i) => i.type));
  assert.ok(!enTypes.has('zh-passive-stack'), 'zh-only type leaked into English analysis');
});

if (failed > 0) {
  console.error(`\n${failed} symmetry check(s) failed.`);
  process.exit(1);
}
console.log('\nBilingual symmetry holds.');
