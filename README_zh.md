# 活人感 `huorengan`

[English README](./README.md)

`huorengan` 是一个中英双语写作 skill：先去掉 AI 味，再把文本往目标人声拉。

它不只是 detector，还包含完整的改写交互：

- 识别 AI 套话、结构反模式、机器人痕迹和节奏问题
- 按场景决定是 `rewrite`、`detect` 还是 `edit`
- 保护不能漂的内容：数字、命令、路径、版本号、人名、引用、日志
- 在文本已经干净后，再根据目标 voice 做轻量“拉人声”

## 你可以把它理解成两层

- **减法**：去掉套话、空话、表演感、客服腔、工程师腔
- **加法**：往 `casual / professional / technical / warm / blunt / custom` 这些目标 voice 靠拢

## 它适合处理什么

- README 开头
- release note
- issue 回复
- 状态同步
- 中英双语公开写作
- AI 先写了一稿，但“每个字都对，就是不像人”的文本

## 快速开始

```bash
git clone https://github.com/fendouai/huorengan.git
cd huorengan
npm test
```

## 常见用法

在 Claude Code、Codex 或其他支持 skill 的 agent 里，通常有这几种调用方式。

具体怎么调用，取决于你的 agent 怎么暴露已安装 skill。常见形式是 slash command，或者直接在对话里点名它。

### 1. 直接调用 skill

```text
/huorengan 请帮我把下面这段活人感一下：

[粘贴文本]
```

### 2. 在对话里自然说

```text
请用 huorengan 改写这段话，让它更自然一点：

这个项目作为我们团队致力于创新的证明。此外，它展示了我们在不断演变的技术格局中的关键作用。
```

### 3. 处理文件内容

```text
/huorengan 请处理 article.md 里的正文。
```

### 4. 先检测，再决定要不要改

```text
/huorengan 先只检测，告诉我哪里最像 AI，先别改。
```

### 5. 指定 voice 或场景

```text
/huorengan 按 blunt 的口气改这段 issue 回复。
```

```text
/huorengan 按 technical 的口气改这段 README 开头。
```

默认理解：

- 直接贴文本，通常走 `rewrite`
- “先看看/先检查”，通常走 `detect`
- “只改这段/只动这个文件”，通常走 `edit`
- README、release note、forum post、issue reply 会自动受 scene pack 约束

## Voice 校准

如果你希望改写结果更像你自己，可以先给一段你自己的写作样本，再让 `huorengan` 按这个 voice 改。

### 校准方式

```text
/huorengan

这是我自己的写作样本，请按这个口气来：
[粘贴你自己写的 2-3 段]

现在请改写这段文本：
[粘贴要处理的文本]
```

### 自然语言说法

```text
请用 huorengan 的 custom voice 模式。

下面是我平时的写法：
[粘贴你自己的 2-3 段]

请按这个口气改写下面这段：
[粘贴文本]
```

它会主要参考这些维度：

- 句长和节奏
- 常用连接词
- 第一人称倾向
- 可观察的写作风格，而不是身份信息

它不会做这些事：

- 不会把样本里的事实或观点搬进新文本
- 不会覆盖 protected spans
- 不会把“像你的风格”做成“冒充某个具体的人”

## 核心入口

- [SKILL.md](./SKILL.md)
- [references/skill-architecture.md](./references/skill-architecture.md)
- [references/scene-packs.md](./references/scene-packs.md)
- [references/examples.md](./references/examples.md)
- [references/quick-checklist.md](./references/quick-checklist.md)

## 两张总览图

![huorengan capability map](./docs/capability-map.svg)

![huorengan skill architecture](./docs/skill-architecture.svg)

## 当前状态

- 已有 bilingual detector
- 已有 scene-aware skill 交互层
- 已有 voice drift 和建议
- `fidelity` 目前还是规则层，不是引擎返回字段

## 许可证

[MIT](./LICENSE)
