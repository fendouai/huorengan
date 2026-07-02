# 活人感 huorengan

> **Subtraction + addition.** Remove AI tone from Chinese or English text, then
> pull the result toward a target human voice.
> 减法 + 加法：去掉「死」，注入「活」。

A bilingual (zh/en) AI-writing skill. Built on the engineering standard of
[`avoid-ai-writing`](https://github.com/conorbronsdon/avoid-ai-writing) with the
Chinese completeness of [`shuorenhua`](https://github.com/MrGeDiao/shuorenhua) —
then goes one step further than either: it doesn't just remove AI tone, it pulls
the rewrite toward a *target human voice*.

Both parent projects explicitly stop short of fitting a specific person's voice.
`avoid-ai-writing` says "sound human"; `shuorenhua` says it doesn't fit a named
individual. **huorengan ("活人感" = alive) closes that gap.**

- **17 pattern categories** (bilingual — see [SKILL.md](./SKILL.md))
- Zero-dependency detection + voice engine (Node ≥18 + browser)
- Three modes: `rewrite` / `detect` / `edit`
- Scene packs (README / release-note / forum-post / issue-reply)
- Protected spans (version numbers, commands, paths, errors never drift)
- **Voice profiles** — pull the rewrite toward a target human voice
  (`none` / `casual` / `professional` / `technical` / `warm` / `blunt` / `custom`)

## The three dimensions / 三个独立维度

| Dimension | What it measures | Layer |
|---|---|---|
| `score` | AI-tone density 0-100 | Subtraction (去味) |
| `fidelity` | Protected-span gate (don't drift facts) | Safety (保真) |
| `voice.drift` | Distance from target voice 0-100 | ★ Addition (注入人声) |

These three are **independent** — never folded into one number. See
[references/voice-contract.md](./references/voice-contract.md).

## Quick start / 快速开始

```bash
git clone https://github.com/ZCodeProject/huorengan.git
cd huorengan
npm test   # 26 checks, zero dependencies, Node >= 18
```

Use it in any agent that supports agentskills.io SKILL.md (Claude Code, Cursor,
Codex, OpenClaw, Copilot, etc.). See [install/](./install/) for platform specifics.

```js
const Huorengan = require("./detector/patterns.js");
const r = Huorengan.analyzeText("您的文本 your text", {
  contextMode: "general",
  sceneMode: "docs",
  voiceMode: "casual",
});
console.log(r.score, r.label);           // AI density
console.log(r.voice.drift, r.voice.suggestions);  // distance + concrete pulls
```

## How it differs from the parents / 与父项目的区别

| | avoid-ai-writing | shuorenhua | **huorengan** |
|---|---|---|---|
| Primary language | English | Chinese-first | **Bilingual (zh=en)** |
| Detection engine | yes (44 types) | no (prose only) | **yes (48 types, bilingual)** |
| Scene × tier matrix | contextMode only | prose | **policy/*.toml (auditable)** |
| Protected spans | partial | yes (full) | **yes (full, in engine contract)** |
| **Voice (addition)** | voice profiles as constraints | disclaimed | **★ drift + concrete pulls** |
| CI gate (prose↔engine) | count consistency | none | **count + policy + fixtures** |

## Architecture / 架构

```
detector/
├── patterns.js          # entry: analyzeText(text, {contextMode,sceneMode,voiceMode,sample})
├── core/                # language-agnostic
│   ├── router (in patterns.js)  # zh/en dispatch by CJK ratio
│   ├── normalize.js     # bypass-trick stripping (ZWSP/homoglyph/roleplay)
│   ├── fingerprints.js  # AI-tool fingerprints (placeholders/citation/UTM)
│   ├── stylometry       # (in patterns.js) sentence-len, TTR, burstiness
│   ├── scoring.js       # the ONE scorer (score / fidelity / drift separate)
│   ├── trinary.js       # FN-biased HUMAN/MIXED/AI classification
│   ├── policy.js        # loads policy/*.toml, drives scene×tier
│   └── voice.js         # ★ addition layer: fingerprint → drift → suggestions
├── zh/    vocabulary · structures · translationtone · tokenizer (char+n-gram)
├── en/    vocabulary · structures · tokenizer
└── CATEGORIES.md        # 48-type ↔ SKILL.md ↔ language anti-drift map

policy/   scenes · tiers · matrix (scene×tier) · voice — TOML, CI-checked
references/   protected-spans · positive-style · voice-contract · translation-tone ·
              phrases-{zh,en} · structures · scene-packs · scene-guardrails · ...
evals/    benchmark (66 SF/SNF) · real-samples · voice-samples · fixtures.json (CI gate)
```

## Related work / 相关项目

- [`avoid-ai-writing`](https://github.com/conorbronsdon/avoid-ai-writing) —
  engineering template, English detection engine, CI standard.
- [`shuorenhua`](https://github.com/MrGeDiao/shuorenhua) — Chinese-first rule
  completeness, scene packs, protected spans, fidelity readback.

## License

MIT.
