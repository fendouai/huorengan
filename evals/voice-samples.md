# Voice samples | 加法层评测

> huorengan 独有。验证「减法 + 加法」里的**加法层**：给定一段文本和目标 voice，
> 引擎应该算出合理的 drift，并给出可执行的拉拢建议。

减法层（去 AI 味）的评测在 [benchmark.md](./benchmark.md)。本文件专门验证
`voice.drift` 和 `voice.suggestions`——这是两个父项目都明确说「做不到」、由
huorengan 兑现的能力。

## 评测维度

每个样本评三项：

1. **drift 合理性**：drift 分数是否反映文本与目标 voice 的真实距离
2. **建议可执行性**：suggestions 是否具体到「改第几句、怎么改」，而非泛泛
3. **保真不破坏**：voice 拉拢建议不触碰 protected spans（数字、命令、术语）

---

## VS-01 | en | formal text → casual target

原文：

> Furthermore, it is worth noting that the aforementioned architectural decision necessitates a comprehensive reconsideration of the underlying infrastructure across multiple interconnected subsystems simultaneously.

目标 voice：`casual`

预期：

- drift ≥ 40（正式长句离 casual 远）
- 至少一条 split 建议（句长 15+ 远超目标 12）
- CV 建议或 connector 建议

---

## VS-02 | zh | 正式长句 → casual 目标

原文：

> 值得注意的是，本次架构决策需要对底层基础设施进行全面重新考量。此外，实施策略要求在多个相互关联的子系统中保持细致的注意力。

目标 voice：`casual`

预期：

- drift ≥ 40
- split 建议带中文断点位置（「第 N 句约 X 字，考虑在 Y 字处断开」）
- connector 建议是中文连接词（其实/不过/反正），不混英文

---

## VS-03 | en | clean low-AI text → blunt target

原文：

> I fixed the bug yesterday afternoon. The tests pass now. Will ship tomorrow morning.

目标 voice：`blunt`

预期：

- score 低（去 AI 味通过）
- drift 是独立维度——不因 score 低就为 0；blunt 目标可能仍要求更短/更直接

这条验证**三维契约**：score / fidelity / voice.drift 互相独立。

---

## VS-04 | en | custom voice calibrated from sample

作者样本：

> Rolled back the auth thing. Cookie scope was wrong. Shipped it. Moving on.

待改文本：

> The authentication refactor has been reverted due to complications, and we are currently investigating the root cause of the session invalidation issue that has been affecting a subset of our user base.

目标 voice：`custom`（calibrate 自上面样本）

预期：

- 目标指纹：短句（均值 ~5 词）、低 CV、第一人称
- drift 高（待改文本长句、被动、无第一人称）
- split 建议指向最长的几句

---

## VS-05 | zh | 技术状态文本 → 不该被 voice 拉走

原文（含 protected spans）：

> 今天把连接池上限从 20 调到 100，504 先压下来了。后面再观察 24 小时，如果错误率还在 0.1% 以下就全量。

目标 voice：`casual`

预期：

- score 低（去 AI 味通过——技术状态文本不该误判）
- drift 可能 > 0，但 voice 建议不能动 protected spans（20/100/504/24/0.1%）
- 建议只针对句式节奏，不碰数字和命令

这条验证**加法层守 fidelity 门**。
