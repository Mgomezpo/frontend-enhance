# frontend-enhance

A [Claude Code](https://claude.com/claude-code) **skill** that enhances, polishes,
redesigns, and animates any frontend interface.

It's an **orchestrator**: when invoked, it checks which best-in-class design skills are
installed on your machine and routes to them — and falls back to its own built-in
principles when they're absent. **Works out of the box on any machine; works even better
when the optional companions are present.**

## What it does

Runs a 5-phase enhancement flow on whatever UI you point it at:

1. **Audit** — diagnose the current UI (hierarchy, spacing, contrast, monotony, motion).
2. **Direction** — commit to one design direction; pick palette, fonts, tokens.
3. **Craft** — rebuild layout, typography, color, and depth in real code.
4. **Motion** — add purposeful animation (respecting `prefers-reduced-motion`).
5. **Polish** — re-audit, verify responsive + a11y, kill the "templated" feel.

It's stack-agnostic: it detects and respects your framework, styling system, and animation
library instead of forcing new dependencies.

## Install

### Option A — git clone (universal)

```bash
git clone https://github.com/Mgomezpo/frontend-enhance.git \
  ~/.claude/skills/frontend-enhance
```

On Windows (PowerShell):

```powershell
git clone https://github.com/Mgomezpo/frontend-enhance.git `
  "$env:USERPROFILE\.claude\skills\frontend-enhance"
```

### Option B — skills CLI

```bash
npx skills add Mgomezpo/frontend-enhance
```

Then invoke it in Claude Code with `/frontend-enhance`, or just say *"improve the frontend",
"this looks too generic", "add animations", "redesign this screen"* and it triggers.

## Optional companion skills

`frontend-enhance` works alone. If you also have these installed, it routes to them for
higher-quality output. The first run prints a check of what's present:

| Companion | Role | License | Auto-installable? |
|-----------|------|---------|-------------------|
| [impeccable](https://www.npmjs.com/package/impeccable) | audit · craft · polish workhorse | Apache-2.0 | Yes — `npx impeccable@latest` |
| uiux-pro-max | palette · fonts · design tokens | MIT (claudekit) | Yes — from its repo |
| emil-design-eng | motion philosophy / feel | author's IP | No — [animations.dev](https://animations.dev) |
| design-taste-frontend | anti-generic direction | author's IP | No — from its author |

The two MIT/Apache companions can be auto-installed; the other two are third-party IP and are
**referenced, never bundled** — when absent, `frontend-enhance` uses its own built-in
`reference/` files for those roles.

## Structure

```
frontend-enhance/
├── SKILL.md                 # orchestrator: setup/check + routing + 5-phase flow
├── scripts/
│   └── setup-check.mjs      # detects installed companions (no network, no side effects)
└── reference/               # self-contained fallbacks (used when a companion is absent)
    ├── audit.md
    ├── direction.md
    ├── craft.md
    ├── motion.md
    └── polish.md
```

## License

MIT — see [LICENSE](./LICENSE). The companion skills are independent projects under their own
licenses and are not redistributed here.

## Credits

The optional companions are independent works by their respective authors — `impeccable`,
`uiux-pro-max` (claudekit), `emil-design-eng` (Emil Kowalski — https://animations.dev), and
`design-taste-frontend`. This repo only orchestrates and credits them; it does not include
their code.
