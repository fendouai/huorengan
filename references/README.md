# References / 参考资料

Human-readable rule source. The engine (`detector/`) is the executable truth
for the detectable subset; these files are the full rule set the model applies,
including judgment calls a regex can't make.

> **Stage 0.** Files below are placeholders; full content lands in Stage 5,
> migrated from `.refs/shuorenhua/references/` (Chinese completeness) and
> `.refs/avoid-ai-writing/SKILL.md` (English), re-tiered and cross-linked.

## File index

| File | Purpose | Source |
|---|---|---|
| `protected-spans.md` | What must never drift (numbers, commands, paths, errors, quotes) | shuorenhua (full) + en additions |
| `positive-style.md` | Subtraction targets — what "more human" looks like | shuorenhua |
| `voice-contract.md` | ★ Addition targets — idiolect fingerprint dimensions | huorengan (new) |
| `phrases-zh.md` | 210+ Chinese phrases, re-tiered T1/T2/T3 | shuorenhua |
| `phrases-en.md` | English phrases, T1/T2/T3 | avoid-ai-writing |
| `structures.md` | 19 cross-lingual structural anti-patterns (zh/en side by side) | shuorenhua |
| `translation-tone.md` | Chinese-specific translationese | shuorenhua |
| `scene-packs.md` | README / release-note / forum-post / issue-reply sub-scenes | shuorenhua (full) |
| `scene-guardrails.md` | 4 primary scenes — what not to touch | shuorenhua |
| `severity.md` | Tier definitions + false-positive guardrails | shuorenhua + avoid-ai-writing |
| `boundary-cases.md` | False-positive regression cases | shuorenhua |
| `operation-manual.md` | Per-issue micro-operations | shuorenhua |
| `examples.md` | rewrite vs annotation mode before/after | shuorenhua |
| `voice/` | ★ Preset idiolect profiles (casual/professional/...) | huorengan (new) |

## Reading order

1. `SKILL.md` — scene + tier + level + output contract (the main judgment).
2. `protected-spans.md` — fence off what must not change, first.
3. `positive-style.md` + `voice-contract.md` — what to aim for (subtract, then add).
4. Per-problem-type: `phrases-{zh,en}.md`, `structures.md`, `operation-manual.md`.
5. Per-scene limits: `scene-guardrails.md`, `scene-packs.md`.
6. Calibration: `severity.md`, `boundary-cases.md`, `examples.md`.
