<div align="center">

# 活人感 · huorengan

### 别再让 AI 写得"像 AI"了——让它写得**像个人**。

[![CI: detector](https://github.com/fendouai/huorengan/actions/workflows/detector-test.yml/badge.svg)](https://github.com/fendouai/huorengan/actions/workflows/detector-test.yml)
[![CI: sync](https://github.com/fendouai/huorengan/actions/workflows/plugin-skill-sync.yml/badge.svg)](https://github.com/fendouai/huorengan/actions/workflows/plugin-skill-sync.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](https://nodejs.org)
[![Languages: zh/en](https://img.shields.io/badge/languages-zh%20%2F%20en-blue)](#)

**中英双语 · 去 AI 味 + 注入人声 · 零依赖 · 140 项 CI 实测**

</div>

---

> **减法 + 加法。** 先去掉「死」(AI 套话、表演腔、工程师腔)，再注入「活」(向目标人声拉拢)。
> 两个父项目都停在"别像 AI"——`活人感` 多走了一步。

```text
你的文本  →  [减法: 去 AI 味]  →  [保真门: 数字/命令/术语不动]  →  [加法: 拉向人声]  →  像人写的
```

<details>
<summary><b>📑 目录</b></summary>

- [🎯 它解决什么问题](#-它解决什么问题)
- [⚡ 30 秒看懂它强在哪](#-30-秒看懂它强在哪)
- [🔥 真实跑出来的证据](#-真实跑出来的证据不是-ppt)
- [🚀 快速开始](#-快速开始)
- [🤖 装到你的 agent](#-装到你的-agent)
- [🧬 三个互相独立的维度](#-三个互相独立的维度)
- [🏗️ 架构](#️-架构双语对称零依赖)
- [🛡️ CI 把散文和引擎绑死](#️-ci-把散文说的和引擎做的绑死)
- [📚 它站在谁的肩上](#-它站在谁的肩上)
- [🎨 6 个人声档](#-6-个人声档每档都有真实样本参照)
- [📖 目录导览](#-目录导览)
- [⚠️ 它不是什么](#️-它不是什么诚实声明)

</details>

---

## 🎯 它解决什么问题

你让 AI 帮你写了一段发布说明、一封邮件、一条 issue 回复。**每个字都对，但一看就不是你写的。**

- 中文的：`值得注意的是` / `赋能` / `闭环` / `综上所述，未来可期` / `稳稳兜住` / `保姆级干货绝绝子`
- 英文的：`delve into` / `seamless` / `In today's ever-evolving landscape` / `serves as a testament` / `Let's dive in!`

现有的工具要么只管英文（`avoid-ai-writing`），要么只管中文还没引擎（`shuorenhua`），**而且都明确说"不负责让文本像某个具体的人写的"**。

`活人感` 是已知范围内第一个**双语 + 有引擎 + 会往目标人声拉**的 skill。

> 📌 **当前状态（v0.1.0）**：减法层（双语去 AI 味）+ 加法层（voice drift/建议）+ policy 数据化 + 70 条 CI 闸门已就绪。`fidelity`（保真门）目前是规则层（由模型遵守 + SNF 用例守护），提升为引擎契约字段是后续工作。详见 [`CHANGELOG.md`](./CHANGELOG.md)。

---

## ⚡ 30 秒看懂它强在哪

![huorengan capability map](./docs/capability-map.svg)

| | avoid-ai-writing | shuorenhua | **活人感 huorengan** |
|---|:---:|:---:|:---:|
| 语言 | 仅英文 | 中文优先 | **中英双语对称** |
| 检测引擎 | ✅ 44 类 | ❌ 只有散文 | ✅ **48 类 + 双语** |
| 同一概念中英同 type | — | — | ✅ **强对称** |
| scene×tier 策略 | 写死散文 | 写死散文 | ✅ **TOML 可审计** |
| protected spans(数字/命令不漂) | 部分 | ✅ 规则完整 | ✅ **规则完整**（引擎字段规划中） |
| **往人声拉(drift+建议)** | ❌ 明说不做 | ❌ 明说不做 | ✅ **★ 核心能力** |
| benchmark ↔ 引擎 CI 绑定 | 计数一致 | ❌ 无 | ✅ **70 条闸门** |

> **关键差异**：两个父项目都把"让文本像具体某个人"列为**做不到**的事。`活人感` 的名字 (`alive`) 就是来兑现这一步的。

> 📊 **17 pattern categories**（[SKILL.md](./SKILL.md) 的人读散文章节）· **48 detector types**（[CATEGORIES.md](./detector/CATEGORIES.md) 的引擎 type；散文类与 type 是多对一映射，故 17↔48 不相等）· 140 CI checks · zero dependencies

---

## 🔥 真实跑出来的证据（不是 PPT）

```bash
$ node -e "console.log(require('./detector/patterns.js').analyzeText(
...   '值得注意的是，我们打造了一套赋能开发者社区的方案，助力企业实现降本增效闭环。综上所述，未来可期！'
... ).score)"
55  # ← AI 重度文本，10 个 issue 命中

$ node -e "console.log(require('./detector/patterns.js').analyzeText(
...   '今天把连接池上限从 20 调到 100，504 先压下来了。观察 24 小时，错误率 0.1% 以下就全量。'
... ).score)"
0   # ← 人类技术文本（含数字/命令/术语），0 误杀
```

**AI 套话 = 高分，人类技术文本 = 0 分。** 这就是减法层该有的样子。

而加法层（两个父项目都做不到的）：

```text
输入: "值得注意的是，本次架构决策需要全面重新考量。此外，实施策略要求细致的注意力。"
目标人声: casual

→ voice.drift = 71
→ 建议: "句长变化小（CV 0.17，目标 0.55）——混入 3-8 字短句制造呼吸感"
        "目标 voice 偏好连接词：其实、不过、反正——当前未出现，可酌情替换现有过渡"
```

**不是泛泛说"你写得不像人"，而是精确到"句长 CV 偏离目标多少、该补哪些连接词"。**

---

## 🚀 快速开始

```bash
git clone https://github.com/fendouai/huorengan.git
cd huorengan
npm test    # 零依赖，140 项检查，Node >= 18
```

**先在自己的文本上试一下**（不用装任何东西，Node ≥ 18 即可）：

```bash
$ node -e "const H=require('./detector/patterns.js'); console.log(H.analyzeText('值得注意的是，我们打造了赋能开发者的方案，助力降本增效闭环。').score)"
28  # ← 把你的话扔进去看分数
```

引擎也能在程序里调——这是完整 API（`score` / `issues` / `voice.drift` / `voice.suggestions`）：

```javascript
const Huorengan = require("./detector/patterns.js");

const r = Huorengan.analyzeText("您的文本 your text", {
  contextMode: "general",     // general | technical | marketing | personal
  sceneMode:   "docs",        // chat | status | docs | public-writing
  voiceMode:   "casual",      // none | casual | professional | technical | warm | blunt | custom
});

r.score              // AI 密度 0-100（唯一评分源）
r.issues[]           // 命中的 48 类问题，带具体建议
r.voice.drift        // ★ 离目标人声的距离 0-100（独立维度）
r.voice.suggestions  // ★ 可执行的拉拢建议
```

> 📌 `fidelity`（保真门）目前是规则层，还**不是** `analyzeText` 的返回字段——见下方[三维说明](#-三个互相独立的维度)。

---

## 🤖 装到你的 agent

绝大多数人装这个 skill 不是为了跑 `npm test`，是为了在 agent 里用。`活人感` 在任何支持 [agentskills.io](https://agentskills.io) SKILL.md 格式的工具里都能跑：

| Agent | 怎么装 |
|---|---|
| **Claude Code** | 把 `SKILL.md` + `references/` + `policy/` 放进 `.claude/skills/huorengan/`；详见 [`install/claude-code.md`](./install/claude-code.md) |
| **Cursor** | 用 [`cursor-rules/huorengan.mdc`](./cursor-rules/huorengan.mdc)，放进 `.cursor/rules/` |
| **Codex / OpenClaw / Hermes** | 指向仓库根，`SKILL.md` frontmatter 自带 openclaw 元数据 |
| **Copilot / Windsurf / Cline** | 把 `SKILL.md` + `references/` + `policy/` 放进各工具的 skills/instructions 目录 |

装好后中英文随便说就行，agent 会自动选模式：

- 「这段去一下 AI 味」 / 「说人话一点」 / 「活人感一下」
- "make this sound less like AI" / "rewrite in a blunt voice for LinkedIn"
- 「按 casual 的口气改」 / "pull this toward a technical voice"

完整平台说明见 [`install/`](./install/)。

---

## 🧬 三个互相独立的维度

这是 `活人感` 的工程灵魂——**绝不把三件事揉成一个分数**：

| 维度 | 衡量什么 | 层 | 状态 |
|---|---|---|---|
| `score` | AI 密度 0-100 | **减法**（去味） | ✅ 已实现 |
| `fidelity` | 保真门（数字/命令/术语有没有漂） | 安全（保真） | 🚧 规划中（见下） |
| `voice.drift` | 离目标人声多远 0-100 | **★ 加法**（注入人声） | ✅ 已实现 |

> **关于 `fidelity` 的诚实说明**：保真（数字/命令/术语/报错不漂）目前在
> [`references/protected-spans.md`](./references/protected-spans.md) 里以**规则**形式存在，
> 由模型在改写时遵守；它**还不是一个独立的引擎返回字段**（`patterns.js` 注释标
> `[stage 2+]`）。误杀防护靠 `references/severity.md` + `evals/benchmark.md` 里的 SNF
> 用例 + 70 条 `fixtures.json` CI 闸门实现。把 fidelity 提升为引擎契约字段是后续工作。

一篇技术文档可能 `score=0`（很干净）但 `voice.drift=80`（离 casual 远）——这是正常的，说明该换 technical 档，**不是文档写得差**。`score` 和 `voice.drift` 是独立的已实现维度，由消费者决定怎么组合。

详见 [`references/voice-contract.md`](./references/voice-contract.md)。

---

## 🏗️ 架构（双语对称，零依赖）

![huorengan skill architecture](./docs/skill-architecture.svg)

上面那张图说的是 **detector 内核**。如果把 `huorengan` 当成一个完整的 skill 来看，还要再加一层“交互与决策”：

```mermaid
flowchart TD
    U["用户请求 / 文本 / 文件"] --> M{"模式<br/>rewrite / detect / edit"}
    M --> S["场景与 scope 判断<br/>chat / status / docs / public-writing"]
    S --> P["先保护 protected spans"]
    P --> D["detector 引擎<br/>score / issues / voice.drift"]
    D --> A{"动作策略"}
    A -->|rewrite| W["按 positive-style + scene-packs 改写"]
    A -->|audit-only| AU["指出缺来源 / 风险 / 边界"]
    A -->|minimal edit| E["最小改动"]
    W --> T["二次回读<br/>5 项残留检查"]
    E --> T
    AU --> O["输出合同"]
    T --> O
    O --> R["可直接发给用户的结果"]
```

这层现在已经在 [SKILL.md](./SKILL.md) + [references/scene-packs.md](./references/scene-packs.md) + [references/examples.md](./references/examples.md) 里补齐；完整版说明见 [references/skill-architecture.md](./references/skill-architecture.md)。

```mermaid
flowchart LR
    TXT["你的文本<br/>zh / en / mixed"] --> ROUTER["core/router<br/>按 CJK 占比分发"]
    ROUTER --> SUB{语言}
    SUB -->|zh| ZH["zh/<br/>词汇·结构·翻译腔·tokenizer"]
    SUB -->|en| EN["en/<br/>词汇·结构·tokenizer"]
    ZH --> CORE
    EN --> CORE
    CORE["core/<br/>normalize · fingerprints<br/>stylometry · scoring<br/>trinary · policy · ★voice"] --> OUT["{score, issues[],<br/>voice.drift,<br/>voice.suggestions[]}<br/>+ trinary classification"]
    OUT -.->|"fidelity: 规则层<br/>(SNF 用例守护)"| NOTE["数字/命令/术语不漂"]
    style CORE fill:#e8f5e9
    style NOTE fill:#fff3e0,stroke-dasharray: 5 5
```

```text
detector/
├── patterns.js          # 入口: analyzeText(text, {contextMode, sceneMode, voiceMode, sample})
├── core/                # 语言无关
│   ├── router           #   zh/en 按 CJK 占比分发
│   ├── normalize.js     #   绕过技巧清理（零宽字符/同形字/角色扮演标记）
│   ├── fingerprints.js  #   AI 工具指纹（占位符/citation/UTM）
│   ├── scoring.js       #   ★ 唯一评分源（score 与 voice.drift 分离）
│   ├── trinary.js       #   FN 偏置的 HUMAN/MIXED/AI 三态分类
│   ├── policy.js        #   加载 policy/*.toml，驱动 scene×tier
│   └── voice.js         #   ★ 加法层：指纹 → drift → 具体建议
├── zh/    词汇 · 结构 · 翻译腔 · tokenizer(字+ngram，零依赖不分词库)
├── en/    词汇 · 结构 · tokenizer
└── CATEGORIES.md        # 48-type ↔ SKILL.md ↔ 语言 反漂移契约

policy/   scenes · tiers · matrix(scene×tier) · voice —— TOML，CI 校验
references/   见 [`references/`](./references/) 目录（protected-spans / positive-style /
              voice-contract / translation-tone / phrases-{zh,en} / structures / scene-packs …）
evals/    benchmark(70 条 SF/SNF) · voice-samples · fixtures.json(CI 闸门)
```

**中文零依赖分词**是工程关键：用字 + ngram + 标点切分，**不引任何分词库**——保住了"Node + 浏览器随便跑、无需安装"这个招牌。

---

## 🛡️ CI 把"散文说的"和"引擎做的"绑死

两个父项目最大的隐患：benchmark（人评）和引擎（机器）各活各的，改了词表可能散文说改了、引擎测不出来。

`活人感` 用 CI 把它们焊死：

| CI 检查 | 作用 |
|---|---|
| `npm test`（140 项） | 引擎回归 + 双语对称 + voice 三维独立 |
| `check-counts.sh` | README 的"N 类"== SKILL.md 的 `###` 数 |
| `check-policy.js` | policy 引用的 scene/tier/voice 名都存在 + matrix 全覆盖 |
| **`fixtures.test.js`** | **70 条 benchmark 用例：SF 必命中、SNF 必不误杀** |
| `sync-plugin-skill.sh` | plugin 副本 == 根 SKILL.md，版本锁 |

> 改一个词、加一个 pattern，如果破坏了任何一条 benchmark 用例——**CI 立刻红**。

---

## 📚 它站在谁的肩上

`活人感` 不是从零造轮子，而是把两个优秀项目**融合 + 进化**：

- **[`avoid-ai-writing`](https://github.com/conorbronsdon/avoid-ai-writing)**（Conor Bronsdon）
  提供工程骨架：零依赖引擎、44 类 type、CI 计数一致性、三态分类。`活人感` 的英文侧与其**字节级对齐**（7/7 差分 + 12/12 契约测试通过）。

- **[`shuorenhua`](https://github.com/MrGeDiao/shuorenhua)**（MrGeDiao）
  提供中文完整度：210+ 中文短语、19 结构反模式、scene packs、protected spans、保真回读。`活人感` 完整吸收（见 [`references/`](./references/) 目录），并按 aaw 的三 tier 模型重标。

`活人感` 自己贡献的三件新事：
1. **双语对称引擎**（同一概念中英同 type，CI 验证）
2. **policy 数据化**（scene×tier 二维表从散文变成可审计 TOML）
3. **★ 加法层 voice**（drift + 具体拉拢建议——两个父项目都明说做不到的）

---

## 🎨 6 个人声档（每档都有真实样本参照）

不抽象——[`references/voice/samples.md`](./references/voice/samples.md) 里每个档都有中英真实文本，你能指着说"这就是 casual 长什么样"：

| 档 | 适合场景 | 句长特征 |
|---|---|---|
| `casual` | blog / 社交 / 社区 | 短句、高 CV、缩写多、第一人称密 |
| `professional` | LinkedIn / 投资人邮件 | 中等句长、低 CV、主动语态、每段一个数字 |
| `technical` | 文档 / 技术博客 | 偏长、极低 CV、术语密集、几乎无第一人称 |
| `warm` | 导师 / onboarding / 感谢 | 中等、直接称呼"你"、承认读者感受 |
| `blunt` | 决策备忘 / 硬反馈 | 极短、结论先行、近零 hedging |
| `custom` | —— | **从你自己的写作样本校准**，拟合可观察风格（句长/节奏/连接词），不拟合隐私 |

`custom` 的边界很清楚：它只拟合**可观察的风格维度**，不是"模仿某个具体的人"。

---

## 📖 目录导览

| 你想… | 看这个 |
|---|---|
| 理解规则全貌 | [`SKILL.md`](./SKILL.md)（双语散文，17 类检测） |
| 知道什么不能动 | [`references/protected-spans.md`](./references/protected-spans.md) |
| 看减法目标 | [`references/positive-style.md`](./references/positive-style.md) |
| **看改写效果（5 组 before/after）** | **[`references/examples.md`](./references/examples.md)** |
| 看加法目标 | [`references/voice-contract.md`](./references/voice-contract.md) |
| 查中文短语 | [`references/phrases-zh.md`](./references/phrases-zh.md)（210+ 条） |
| 按场景调力度 | [`policy/matrix.toml`](./policy/matrix.toml)（scene×tier） |
| 看人声档参数 | [`policy/voice.toml`](./policy/voice.toml) |
| 验证引擎 | `npm test`（140 项）/ `npm run gen-fixtures`（刷 benchmark 闸门） |
| 装到各平台 | [`install/`](./install/)（Claude Code / Cursor / Codex / Copilot / …） |

---

## ⚠️ 它不是什么（诚实声明）

- **不是** AI 检测器。它不判断"这段是不是 AI 写的"，而是帮你的文本**少点 AI 味、多点人味**。
- **不是**万能抛光器。过度套用每条规则会把人类写作推向 AI 的统计特征——`活人感` 会提醒你别抛光到失真。
- **不是**隐私拟合器。`custom` 只学风格维度，不复制某个真实作者的语义或身份。
- **信号，不是证据。** 命中的模式在 LLM 输出里更常见，但赶稿的人、写第二语言的人也会触发——别拿它做学术诚信/招聘/发表的单一依据。

---

<div align="center">

**140 项 CI 实测 · 48 检测类型 · 中英双语 · 零依赖**

`去 AI 味` ≠ `像人写` —— `活人感` 把后半句也做了。

MIT License · 欢迎贡献（见 [`CONTRIBUTING.md`](./CONTRIBUTING.md)）· [`CHANGELOG.md`](./CHANGELOG.md)

</div>
