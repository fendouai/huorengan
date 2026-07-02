# Contributing to huorengan

Thanks for helping. huorengan is a bilingual (zh/en) AI-writing skill that does
two things: **subtract** AI tone and **add** a target human voice. Keeping both
axes correct across two languages is the whole game.

## The three non-drift contracts

Before any change, understand these — CI enforces all three:

1. **One scorer.** `score` (AI density) lives only in `detector/core/scoring.js`.
   `fidelity` is a gate, not a score. `voice.drift` is an independent dimension.
   Never fold one into another.

2. **Count consistency.** README's "**NN pattern categories**" must equal the
   detectable `###` count under `## What to remove or fix` in `SKILL.md`, and
   every detector `type` must appear in `CATEGORIES.md`. Adding a rule = bump
   both the README number and CATEGORIES, or CI (`check-counts.sh`,
   `categories.test.js`) goes red.

3. **Policy ↔ engine alignment.** Any scene/tier/voice NAME referenced in
   `policy/*.toml` must exist in the engine enums, and `matrix.toml` must cover
   every scene × tier cell. CI (`check-policy.js`) enforces this. When you add a
   scene or tier, update the enum **and** every matrix row.

## The two axes — don't conflate them

- **Tier** (T1/T2/T3) = how strongly a pattern signals AI. From avoid-ai-writing.
- **Scene** (chat/status/docs/public-writing) = where the text ships, how much it tolerates. From shuorenhua.

They are independent. `matrix.toml` is the explicit intersection. A word can be
T1 (always severe) but suppressed in a scene that tolerates it — that's a cell
in the matrix, not a contradiction.

## Bilingual symmetry

A structural pattern that exists in both languages (binary contrast, summary
closer, false agency, three-list compulsion) should be implemented in **both**
`zh/` and `en/` with the same `type`, and documented once in `structures.md`
with zh/en examples side by side. `bilingual.test.js` catches asymmetry.

## Workflow

1. Edit the rule in `SKILL.md` (bilingual prose) first.
2. Implement the detectable subset in `detector/{core,zh,en}/`.
3. Map it in `detector/CATEGORIES.md`.
4. If it changes scene/tier behavior, update `policy/` and `matrix.toml`.
5. Add fixtures in `detector/fixtures/` + a benchmark case in `evals/` if it
   fixes a real AI tell (SF) or protects a real human case (SNF).
6. `npm test` locally; the bundled `plugins/.../SKILL.md` regenerates via
   `scripts/sync-plugin-skill.sh`.
7. Bump `version:` in `SKILL.md` frontmatter and `CHANGELOG.md`; the plugin
   manifest version is checked against the frontmatter in CI.

## Related projects

huorengan stands on:
- [`avoid-ai-writing`](https://github.com/conorbronsdon/avoid-ai-writing) —
  engineering template, English detection engine, CI standard.
- [`shuorenhua`](https://github.com/MrGeDiao/shuorenhua) — Chinese-first rule
  completeness, scene packs, protected spans, fidelity readback.

Snapshots of both live in `.refs/` for local cross-checking (git-ignored).
