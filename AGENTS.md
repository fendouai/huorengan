# AGENTS.md

`活人感 huorengan` is a bilingual (Chinese + English) AI-writing skill: it
removes AI tone (subtraction) **and** pulls the result toward a target human
voice (addition). Built on the engineering standard of
`avoid-ai-writing` with the Chinese completeness of `shuorenhua`.

## What lives where

- `SKILL.md` — the only rule entry point + mode contract. Bilingual prose.
- `detector/` — zero-dependency detection engine (Node ≥18 + browser).
  - `core/` language-agnostic: `router`, `stylometry`, `fingerprints`,
    `voice` (addition layer), `scoring` (the ONE scorer).
  - `zh/` and `en/` — symmetric per-language modules.
  - `CATEGORIES.md` — anti-drift contract mapping `type` ↔ SKILL.md section.
- `references/` — human-readable rule source (protected-spans, phrases,
  structures, scene-packs, voice-contract).
- `policy/` — scene × tier × voice as auditable `.toml` data, not prose.
- `evals/` — benchmark (SF/SNF), real samples, voice samples, fixtures.
- `plugins/`, `cursor-rules/`, `install/` — platform packaging.
- `.refs/` — local snapshots of the two parent projects for cross-checking
  (git-ignored).

## Three contracts that must never drift

1. **One scorer.** `score` is computed only in `core/scoring.js`. `fidelity`
   is a gate, not a score. `voice.drift` is an independent dimension. Never
   mix them.
2. **Count consistency.** README's "N pattern categories" must equal the
   detectable `###` count in SKILL.md, and every detector `type` must be
   documented in `CATEGORIES.md`. CI (`check-counts.sh`, `categories.test.js`)
   enforces both.
3. **Policy ↔ engine alignment.** Names referenced in `policy/*.toml` must
   exist in the engine enums; `matrix.toml` must cover every scene×tier
   cell. CI (`check-policy.js`) enforces this.

## Modes (same as avoid-ai-writing, plus voice injection)

`rewrite` (default) / `detect` / `edit`. Every mode runs protected-spans
detection FIRST. `voiceMode ≠ none` injects voice-pull suggestions.

## Related work

- `avoid-ai-writing` (conorbronsdon) — engineering template + English rules.
- `shuorenhua` (MrGeDiao) — Chinese-first rule completeness.
