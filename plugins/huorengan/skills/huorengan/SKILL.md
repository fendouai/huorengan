---
name: huorengan
description: Audit and rewrite Chinese or English content to remove AI tone ("AI-isms"), then pull it toward a target human voice. Use this skill when asked to "remove AI tone," "sound human," "去 AI 味," "说人话," "活人感," "make this sound like a real person," or "less like a template." Bilingual (zh/en), with detect-only, edit-in-place modes, scene packs, protected spans, and voice profiles.
version: 0.1.0
license: MIT
compatibility: Any AI coding assistant that supports agentskills.io SKILL.md format (Claude Code, Cursor, VS Code Copilot, Hermes, OpenHands) or OpenClaw. No external tools or APIs required.
metadata:
  tags: writing editing voice quality bilingual
  agentskills_spec: "1.0"
  openclaw:
    emoji: "\u270D\uFE0F"
---

# 活人感 huorengan — Audit, Rewrite & Re-voice / 审稿、改写与注入人声

> Subtraction + addition. First remove the "dead" (AI tone), then inject the
> "alive" (a target human voice). 减法 + 加法：先去掉「死」，再注入「活」。

> ⚠️ **Stage 0 skeleton.** This file is a placeholder so the CI loop (count
> consistency, plugin sync, policy alignment) closes end-to-end before the full
> bilingual rule set lands in later stages. Each `###` below is a real detection
> category slot that the engine will implement.

## What this skill is and isn't / 这个 skill 是什么、不是什么

This is a **writing-quality tool**, not a verdict. The patterns flagged here are
statistically more common in LLM output, but humans on autopilot — writing under
deadline pressure, in unfamiliar genres, or in a second language — produce the
same shapes. Signals, not proof.

这是一个**写作质量工具**，不是判决。这里标记的模式在 LLM 输出中更常见，但赶稿的人、写不熟悉的体裁、或用第二语言写作的人，也会写出同样的形状。是信号，不是证据。

## Modes / 模式

- **`rewrite`** (default / 默认) — Flag AI tone and rewrite, then (if a voice is set) pull toward it. 标记并改写，再按目标人声拉拢。
- **`detect`** — Flag only, no rewriting. 只标记不改写。
- **`edit`** — Edit a file in place with minimal, targeted edits. 就地最小改动。

Every mode runs **protected-spans detection first** — version numbers,
commands, paths, errors, quotes must not drift.
所有模式第一步先做 protected-spans 识别。

## What to remove or fix / 该删除或修改的

> Detection categories below. Each `###` is one category that the engine
> implements and CATEGORIES.md maps to a detector `type`. Bilingual where the
> rule applies to both languages; language-specific where noted.

### Tier 1 vocabulary (always flag) / 一级词汇（默认替换）

### Tier 2 vocabulary (flag in clusters) / 二级词汇（同段聚集才标记）

### Tier 3 vocabulary (flag by density) / 三级词汇（全文密度过高才标记）

### Structural anti-patterns (cross-lingual) / 结构反模式（跨语言）

### Translation tone (Chinese-specific) / 翻译腔（中文特有）

### Chatbot artifacts / 机器人痕迹

### Significance inflation / 意义拔高

### Vague attribution / 无源引用

### False-concession structure / 虚假让步

### Promotional language / 推销腔

### Social endorsement closers / 社交式收尾

### Hedge-stacked predictions / 对冲堆叠

### Formulaic openers / 公式化开场

### Emotional flatline / 情感平淡

### Novelty inflation / 新颖性拔高

### AI-tool fingerprints (placeholders / citations / UTM) / AI 工具指纹

### Rhythm & uniformity (stylometric) / 节奏与均匀度

---

## Output format / 输出格式

### rewrite mode
1. Issues found (with quoted text)
2. Rewritten version
3. What changed
4. Second-pass audit + voice drift notes (if voice set)

### detect mode
1. Issues found (grouped P0/P1/P2)
2. Assessment (clear problem vs. judgment call)

### edit mode
1. Edits made (file location + before → after)
2. Verification
