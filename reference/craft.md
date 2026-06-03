# Craft — execute the direction in code

Goal: rebuild the UI to express the chosen direction. Production-grade, not prototype.

## Layout

- Establish a clear grid and stick to it. Align everything to it.
- Use whitespace as a tool, not leftover. Group related items tight; separate groups wide.
- One clear focal point per screen. Lead the eye top-down / primary-first.
- Constrain content width for readability; don't let text run full-bleed on wide screens.

## Typography

- Apply the scale from direction with real weight contrast. Headings earn their size.
- Body 16px+, line-height ~1.5, measure 65–75ch.
- Tighten heading line-height and letter-spacing; loosen body. Details matter.

## Color & depth

- Apply tokens consistently; color should mean something.
- Build depth with intent: subtle elevation on interactive/raised surfaces, not everywhere.
- Prefer layered backgrounds + soft borders over heavy drop shadows. One shadow system.
- Re-verify contrast after recoloring (body ≥4.5:1).

## Components

- Reuse existing components/conventions before inventing new ones — match the codebase.
- Consistent padding, radius, border, and state styles across components.
- Design the interactive states explicitly: default / hover / active / focus / disabled.
- Design the empty, loading, and error states — not just the happy path.

## Responsive

- Verify at mobile and desktop. Reflow, don't just shrink. Hit targets ≥44px on touch.

## Craft bar

Beautiful, responsive, fast, precise, bug-free, on-brand. Don't stop at "fine" — push to
the detail that makes it feel intentional. If `impeccable` is installed, prefer its
layout/typeset/colorize/shape references; this file is the fallback.
