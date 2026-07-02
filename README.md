# 活人感 huorengan

> **Subtraction + addition.** Remove AI tone from Chinese or English text,
> then pull the result toward a target human voice. 减法 + 加法：去掉「死」，
> 注入「活」。

A bilingual (zh/en) AI-writing skill built on the engineering standard of
[`avoid-ai-writing`](https://github.com/conorbronsdon/avoid-ai-writing) with the
Chinese completeness of [`shuorenhua`](https://github.com/MrGeDiao/shuorenhua).

- **17 pattern categories** (bilingual — see SKILL.md)
- Zero-dependency detection engine (Node ≥18 + browser)
- Three modes: `rewrite` / `detect` / `edit`
- Scene packs (README / release-note / forum-post / issue-reply)
- Protected spans (version numbers, commands, paths, errors never drift)
- **Voice profiles** — pull the rewrite toward a target human voice
  (casual / professional / technical / warm / blunt / custom)

> ⚠️ **Stage 0 skeleton.** The full rule set, engine, references, evals, and
> packaging land in stages 1–6. This README's count bullet is kept in lockstep
> with SKILL.md by `scripts/check-counts.sh`.

## Status

Stage 0 — skeleton, CI loop, and reference snapshots in place.

## Related work

- `avoid-ai-writing` — engineering template + English detection engine.
- `shuorenhua` — Chinese-first rule completeness + scene packs + protected spans.
