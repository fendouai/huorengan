# Install huorengan in Claude Code / 在 Claude Code 安装

## Quick install / 快速安装

```bash
# Clone the repo
git clone https://github.com/ZCodeProject/huorengan.git
cd huorengan

# Verify the engine works (zero dependencies, needs only Node >= 18)
npm test
```

Then point Claude Code at the skill. Two ways:

### Option A — as a project skill / 作为项目 skill

Copy or symlink `SKILL.md` into your project's `.claude/skills/huorengan/`:

```bash
mkdir -p .claude/skills/huorengan
cp /path/to/huorengan/SKILL.md .claude/skills/huorengan/
cp -R /path/to/huorengan/references .claude/skills/huorengan/
cp -R /path/to/huorengan/policy .claude/skills/huorengan/
```

### Option B — via the Cowork plugin marketplace / 通过 Cowork 插件市场

```bash
# In Claude Code, add the marketplace then install the plugin
/plugin marketplace add ZCodeProject/huorengan
/plugin install huorengan
```

See `.claude-plugin/marketplace.json` + `plugins/huorengan/`.

## Using it / 使用

Just describe what you want in natural language — Chinese or English:

- 「这段去一下 AI 味」 / 「说人话一点」
- "Make this sound less like AI" / "rewrite in a blunt voice for LinkedIn"
- 「按 casual 的语气改一下」 / "pull this toward a casual voice"

Claude Code picks the mode (rewrite / detect / edit) from context. Pass
`sceneMode` (chat/status/docs/public-writing) and `voiceMode`
(none/casual/professional/technical/warm/blunt/custom) when you want to be
explicit.

## Requirements / 要求

- Claude Code (any version supporting agentskills.io SKILL.md)
- Node >= 18 (only if you want to run the detector engine locally; the skill
  itself works without it)

## Other platforms / 其他平台

See sibling files for Cursor (`cursor.md` + `../cursor-rules/huorengan.mdc`),
Codex, OpenClaw, ChatGPT, Windsurf, Cline, VS Code Copilot.
