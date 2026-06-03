# Direction — commit to one aesthetic

Goal: decide ONE design direction and the concrete tokens to express it. The most
common reason AI design looks generic is jumping to a default aesthetic instead of
choosing one on purpose.

## 1. Read the room

Infer what this product actually is before picking a look:
- **Who uses it, in what mood/context?** (focused work tool vs. expressive marketing)
- **What's the emotional target?** trustworthy / playful / premium / technical / calm / bold
- **What does design serve here?** For app/dashboard UI, design serves the task (clarity wins).
  For landing/portfolio, design IS the product (expression wins).

Write one sentence: *"This should feel ___, for ___, doing ___."* Everything else follows from it.

## 2. Pick a direction (commit)

Choose ONE and don't blend three:
- **Editorial** — strong type, generous whitespace, restrained color.
- **Technical/precise** — tight grid, mono accents, functional density.
- **Soft/premium** — muted palette, gentle depth, careful motion.
- **Bold/expressive** — high contrast, large type, saturated accent, motion-forward.
- **Minimal/quiet** — near-monochrome, one accent, near-zero ornament.

## 3. Concrete tokens

Lock these before writing component styles:

**Color** (use OKLCH; build a ramp, not random hexes)
- `bg`, `surface`, `ink` (text), one `accent`, one `muted`. Verify contrast (see audit).
- On colored backgrounds, use a darker shade of the same hue for text, not gray.

**Type**
- Max 3 families (display + body + optional mono). Pair on a contrast axis (serif+sans,
  geometric+humanist), never two-similar-sans. Weight contrast ≥1.25 between steps.

**Spacing** — one scale (e.g. 4/8/12/16/24/32/48/64). No arbitrary values.

**Radius / shadow / border** — one consistent system. Pick a personality and hold it.

## Output

A tiny design-token block (CSS vars / Tailwind theme extension) + a one-line statement of
the direction. Hand it to **craft**. If `uiux-pro-max` is installed, prefer its palette/font
generation here; this file is the fallback.
