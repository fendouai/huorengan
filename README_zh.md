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
