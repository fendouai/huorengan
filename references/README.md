# References / 参考资料

Human-readable rule source. The engine (`detector/`) is the executable truth
for the detectable subset; these files are the full rule set the model applies,
including judgment calls a regex can't make.

Migrated from shuorenhua (Chinese completeness) + avoid-ai-writing (English),
with huorengan-specific additions (voice-contract, translation-tone).

## File index

| File | Purpose | Source |
|---|---|---|
| `protected-spans.md` | What must never drift (numbers, commands, paths, errors, quotes) | shuorenhua |
| `positive-style.md` | Subtraction targets — what "more human" looks like | shuorenhua |
| `voice-contract.md` | ★ Addition targets — idiolect fingerprint dimensions | huorengan (new) |
| `translation-tone.md` | Chinese-specific translationese (zh-only types) | huorengan (new) |
| `phrases-zh.md` | 210+ Chinese phrases, T1/T2/T3 | shuorenhua |
| `phrases-en.md` | English phrases, T1/T2/T3 | shuorenhua |
| `structures.md` | 19 cross-lingual structural anti-patterns (zh/en side by side) | shuorenhua |
| `scene-packs.md` | README / release-note / forum-post / issue-reply sub-scenes | shuorenhua |
| `scene-guardrails.md` | 4 primary scenes — what not to touch | shuorenhua |
| `severity.md` | Tier definitions + false-positive guardrails | shuorenhua |
| `boundary-cases.md` | False-positive regression cases | shuorenhua |
| `operation-manual.md` | Per-issue micro-operations | shuorenhua |
| `examples.md` | rewrite vs annotation mode before/after | shuorenhua |
| `voice/` | Preset idiolect profiles (reserved for stage 6) | huorengan |

## Reading order

1. `SKILL.md` — scene + tier + level + output contract (the main judgment).
2. `protected-spans.md` — fence off what must not change, first.
3. `positive-style.md` (subtract) + `voice-contract.md` (add) — what to aim for.
4. Per-problem-type: `phrases-{zh,en}.md`, `structures.md`, `translation-tone.md`, `operation-manual.md`.
5. Per-scene limits: `scene-guardrails.md`, `scene-packs.md`.
6. Calibration: `severity.md`, `boundary-cases.md`, `examples.md`.
