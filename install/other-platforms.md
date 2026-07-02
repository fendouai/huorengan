# Install on other platforms / 其他平台安装

huorengan works on any agent supporting the agentskills.io SKILL.md format.
The core install is the same everywhere — get `SKILL.md` + `references/` +
`policy/` + `detector/` into a place the agent reads.

## Platform specifics

### Cursor
Use the Cursor rule at [`../cursor-rules/huorengan.mdc`](../cursor-rules/huorengan.mdc).
Drop it in `.cursor/rules/`. The `.mdc` frontmatter targets `*.md`/`*.mdx`/`*.txt` globs.

### Codex / OpenClaw / Hermes / OpenHands
Point the agent at the repo root. The `SKILL.md` frontmatter declares
`openclaw` metadata; OpenClaw reads it directly.

### VS Code Copilot / Windsurf / Cline
Copy `SKILL.md` + `references/` + `policy/` into the agent's instructions/
skills directory per that tool's convention. The skill is self-contained — no
build step.

### ChatGPT (custom GPT / instructions)
Paste the contents of `SKILL.md` into the GPT's custom instructions. For
engine-backed detection, the `detector/` runs server-side in Node >= 18.

## Verify the engine / 验证引擎

Regardless of platform, the detector is zero-dependency and runs anywhere:

```bash
node detector/__tests__/patterns.test.js   # or: npm test
```

26 checks, no install needed beyond Node >= 18.

## Which file does what / 各文件作用

| File | Role |
|---|---|
| `SKILL.md` | The only rule entry point the agent reads |
| `references/` | Full rule set (phrases, structures, scene-packs, voice-contract) |
| `policy/` | scene×tier×voice as auditable TOML |
| `detector/` | Zero-dep engine (optional; for programmatic scoring) |
| `plugins/huorengan/` | Cowork plugin packaging |
| `cursor-rules/huorengan.mdc` | Cursor rule port |
