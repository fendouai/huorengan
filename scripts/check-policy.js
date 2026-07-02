/**
 * huorengan — policy ↔ engine alignment check
 *
 * policy/*.toml is the auditable expression of the scene × tier × voice
 * strategy. A policy file that nothing checks rots — so this script makes the
 * contract executable:
 *
 *   - every scene / tier / voice NAME referenced in policy/*.toml must be a
 *     real value in the engine enums
 *   - matrix.toml must define a row for every scene, and a T1/T2/T3 policy
 *     for every (scene × tier) cell
 *
 * This is the huorengan-specific CI guard: the two parent projects hardcode
 * these axes in prose; here they are data, and data gets checked.
 *
 * Dependency-free; runs on node >= 18.
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

let failed = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`  \u2713 ${name}`);
  } catch (err) {
    failed++;
    console.error(`  \u2717 ${name}`);
    console.error(`    ${err.message}`);
  }
}

// ─── Engine enums (single source of truth; detector imports the same) ──────
// NOTE: mirrored here so CI can run without loading the full engine. When the
// detector lands, core/enums.js will export these and this script will require
// it; the values must stay identical. Keep them in lockstep.
const SCENES = ['chat', 'status', 'docs', 'public-writing'];
const TIERS = ['T1', 'T2', 'T3'];
const VOICES = ['none', 'casual', 'professional', 'technical', 'warm', 'blunt', 'custom'];
const CONTEXTS = ['general', 'technical', 'marketing', 'personal'];
const TIER_ACTIONS = ['flag', 'suppress', 'flag_conservative', 'flag_relaxed'];

// ─── Minimal TOML subset parser (zero-dependency) ──────────────────────────
// Handles [table.headers], key = "value", key = number, key = true/false,
// and arrays of strings. Sufficient for policy/*.toml; not a general parser.
function parseToml(src) {
  const result = {};
  let current = result;
  for (const raw of src.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    if (!line) continue;
    const table = line.match(/^\[([^\]]+)\]$/);
    if (table) {
      const parts = table[1].split('.').map((s) => s.trim());
      current = result;
      for (const p of parts) {
        current[p] = current[p] || {};
        current = current[p];
      }
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_]+)\s*=\s*(.+)$/);
    if (!kv) throw new Error(`unparseable TOML line: ${raw}`);
    const [, key, rawVal] = kv;
    let val;
    const v = rawVal.trim();
    if (v === 'true') val = true;
    else if (v === 'false') val = false;
    else if (/^-?\d+(\.\d+)?$/.test(v)) val = Number(v);
    else if (v.startsWith('"')) val = v.replace(/^"|"$/g, '');
    else if (v.startsWith('[')) val = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^"|"$/g, '')).filter(Boolean);
    else val = v;
    current[key] = val;
  }
  return result;
}

function loadToml(name) {
  const p = path.join(__dirname, '..', 'policy', name);
  if (!fs.existsSync(p)) return null;
  return parseToml(fs.readFileSync(p, 'utf8'));
}

console.log('policy \u2194 engine alignment');

const scenes = loadToml('scenes.toml') || {};
const tiers = loadToml('tiers.toml') || {};
const matrix = loadToml('matrix.toml') || {};
const voice = loadToml('voice.toml') || {};

// ─── 1. scenes.toml references only known scenes ──────────────────────────
check('scenes.toml references only known scenes', () => {
  const declared = Object.keys(scenes).filter((k) => !k.startsWith('_'));
  const unknown = declared.filter((s) => !SCENES.includes(s));
  assert.deepEqual(unknown, [], `scenes.toml declares unknown scenes: ${unknown.join(', ')}`);
  const missing = SCENES.filter((s) => !declared.includes(s));
  assert.deepEqual(missing, [], `scenes.toml missing scenes: ${missing.join(', ')}`);
});

// ─── 2. tiers.toml references only known tiers ────────────────────────────
check('tiers.toml references only known tiers', () => {
  const declared = Object.keys(tiers).filter((k) => !k.startsWith('_'));
  const unknown = declared.filter((t) => !TIERS.includes(t));
  assert.deepEqual(unknown, [], `tiers.toml declares unknown tiers: ${unknown.join(', ')}`);
});

// ─── 3. matrix.toml covers every scene × tier cell ────────────────────────
// The core anti-drift guard: the two orthogonal axes (scene, tier) from the
// parent projects must be unified here as an explicit 2D table with no gaps.
check('matrix.toml covers every scene \u00d7 tier cell', () => {
  const missing = [];
  for (const scene of SCENES) {
    const row = matrix[scene];
    if (!row) {
      missing.push(`${scene} (no row)`);
      continue;
    }
    for (const tier of TIERS) {
      const cellKey = `${tier}_action` in row ? `${tier}_action` : `${tier}`;
      if (!(cellKey in row)) {
        missing.push(`${scene}.${tier}`);
      } else if (typeof row[cellKey] === 'string' && !TIER_ACTIONS.includes(row[cellKey]) && !/^\d+$/.test(String(row[cellKey]))) {
        missing.push(`${scene}.${tier} (bad action "${row[cellKey]}")`);
      }
    }
  }
  assert.deepEqual(missing, [], `matrix.toml missing/invalid cells: ${missing.join(', ')}`);
});

// ─── 4. voice.toml references only known voices ───────────────────────────
check('voice.toml profiles reference only known voices', () => {
  const declared = Object.keys(voice).filter((k) => !k.startsWith('_'));
  const unknown = declared.filter((v) => !VOICES.includes(v));
  assert.deepEqual(unknown, [], `voice.toml declares unknown voices: ${unknown.join(', ')}`);
});

if (failed > 0) {
  console.error(`\n${failed} policy check(s) failed.`);
  process.exit(1);
}
console.log('\npolicy \u2194 engine contract holds.');
