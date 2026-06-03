---
name: frontend-enhance
description: Orchestrator bundle to enhance/polish/redesign/animate ANY frontend interface. Use whenever the user talks about "improving the frontend", "it looks too generic/templated", UI enhancement, polishing the design, adding animations, microinteractions, redesigning a screen, improving typography/color/spacing/hierarchy, or making an app "feel premium". It routes to the best design skills installed on the machine and falls back to its own built-in principles when they are absent. Trigger BEFORE touching UI code.
version: 2.0.0
user-invocable: true
license: MIT
argument-hint: "[audit|direction|craft|motion|polish] [target]"
---

# Frontend Enhance — design orchestrator

A router, not a reimplementation. It enhances frontend UI by combining a small set
of best-in-class design skills **if they are installed**, and falling back to its
own built-in principles (`reference/*.md`) when they are not. Works out of the box
on any machine; works *better* when the optional companions are present.

## Setup / check (run once per session, FIRST)

Before doing any UI work, detect which optional companion skills are available and
adapt. Do this exactly once per conversation; if you've already run it, skip.

1. **Detect companions.** Run the check script and read its output:
   ```bash
   node "$HOME/.claude/skills/frontend-enhance/scripts/setup-check.mjs"
   ```
   It prints, for each companion, `PRESENT`, `INSTALLABLE`, or `MANUAL`, plus the
   exact install command when one exists. (On Windows PowerShell the script also
   works via `node "$env:USERPROFILE\.claude\skills\frontend-enhance\scripts\setup-check.mjs"`.)

2. **For each companion — decide:**
   - **PRESENT** → use it (see the routing table below). No action needed.
   - **INSTALLABLE** (redistributable) → offer to install it, then use it:
     - `impeccable` (Apache-2.0) → `npx impeccable@latest` to install into the project.
     - `uiux-pro-max` (MIT) → install from its source, then it lives in `~/.claude/skills/`.
   - **MANUAL** (no redistribution license) → do NOT auto-install. Note the link and
     **fall back to this skill's own `reference/` file** for that role:
     - `emil-design-eng` → motion philosophy. Get it from its author; otherwise use `reference/motion.md`. (Inspired by Emil Kowalski — https://animations.dev)
     - `design-taste-frontend` → anti-generic direction; otherwise use `reference/direction.md`.

3. **Proceed** with whatever is available. Never block on a missing companion — the
   built-in `reference/` files make this skill fully functional alone.

## Routing table — role → use companion if present, else built-in

| Role | Companion (if installed) | Built-in fallback |
|------|--------------------------|-------------------|
| Audit / critique current UI | `impeccable` (`reference/audit.md`, `critique.md`) | `reference/audit.md` |
| Design direction (anti-generic) | `design-taste-frontend` | `reference/direction.md` |
| Palette / fonts / design tokens | `uiux-pro-max` | `reference/direction.md` |
| Craft: layout, type, color, depth | `impeccable` (`reference/{layout,typeset,colorize,shape,bolder}.md`) | `reference/craft.md` |
| Motion: what/when to animate, feel | `emil-design-eng` | `reference/motion.md` |
| Final polish + re-audit | `impeccable` (`reference/polish.md`) | `reference/polish.md` |

**Animation library:** default to the project's existing animation lib. If none and the
project is React, use `framer-motion` (`import { motion, AnimatePresence } from 'framer-motion'`).
Respect whatever the project already uses.

## Recommended flow (combine — don't use one phase alone)

1. **Audit** what exists → concrete problem list (hierarchy, spacing, contrast, monotony,
   missing depth/motion). Use `impeccable` audit if present, else `reference/audit.md`.
2. **Direction** → commit to ONE design direction; pick palette/fonts/tokens.
   Use `design-taste-frontend` + `uiux-pro-max` if present, else `reference/direction.md`.
3. **Craft** → rebuild hierarchy, typography, color, depth. `impeccable` craft refs if
   present, else `reference/craft.md`.
4. **Motion** → decide what to animate and how, then implement. `emil-design-eng` if
   present, else `reference/motion.md`.
5. **Polish** → re-audit, verify responsive (mobile/desktop), accessibility, and that
   nothing reads as templated. `impeccable` polish if present, else `reference/polish.md`.

## Rules

- **Audit before you touch.** No style changes without a diagnosis first.
- **Commit to one direction.** Don't blend three aesthetics; pick one and execute with conviction.
- **Motion with purpose.** Animate to guide attention and give feedback, not to decorate.
  Always respect `prefers-reduced-motion`.
- **Stay stack-agnostic.** Detect and respect the project's framework, styling system, and
  animation library. Prefer what's already there over introducing new dependencies.
- **Don't break logic.** Enhancement is visual/interaction only; data and state are not
  touched unless explicitly requested.

## How it triggers

The user does NOT need to name any companion skill. When they say "let's improve the
frontend", "this looks too generic", "add some animations", or "redesign X", this bundle
activates, runs the setup/check, and decides what to combine for that specific task.
