# Changelog

All notable changes to huorengan.

The format is based on [Keep a Changelog](https://keepachangelog.com/).

## [0.1.0] — Unreleased

### Added — Stage 0 (skeleton)
- Project skeleton: directory layout, `package.json`, `LICENSE` (MIT), `.gitignore`.
- `AGENTS.md` (agent entry point) with the three non-drift contracts.
- `.claude-plugin/marketplace.json` + `plugins/huorengan/` Cowork packaging skeleton.
- `.github/workflows/`: `detector-test.yml` (engine tests) + `plugin-skill-sync.yml`
  (count consistency, policy alignment, plugin sync, version lock).
- `scripts/`: `check-counts.sh`, `sync-plugin-skill.sh`, `check-policy.js`
  (huorengan-specific policy ↔ engine alignment guard).
- `policy/`: `scenes.toml`, `tiers.toml`, `matrix.toml` (scene × tier 2D table),
  `voice.toml` (6 voice profiles + none/custom) — the auditable strategy layer.
- Placeholder `SKILL.md` (bilingual section structure) + `README.md`.
- `.refs/` snapshots of `avoid-ai-writing` and `shuorenhua` for cross-checking
  (git-ignored).

### Pending — Stages 1–6
- Stage 1: refactor aaw's `patterns.js` into `core/` + `en/`, behavior-aligned.
- Stage 2: `zh/` modules + tokenizer, re-tier 210+ Chinese phrases.
- Stage 3: wire `policy/` into the engine.
- Stage 4: ★ addition layer `core/voice.js` + voice-contract.
- Stage 5: absorb sh's full `references/` + scene-packs + protected-spans + evals.
- Stage 6: full packaging matrix (8 platforms) + bilingual README contract.
