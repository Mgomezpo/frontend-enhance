# Motion — animate with purpose

Goal: add motion that guides attention and gives feedback. Motion is a tool, not decoration.
(For deeper motion philosophy, the `emil-design-eng` companion goes further — this is the
self-contained fallback.)

## When to animate

- **Feedback** — confirm a user action (press, toggle, submit, success/error).
- **Continuity** — show where things come from / go to (a panel slides from the edge it's anchored to).
- **Attention** — guide the eye to what changed (a new item, a value update).
- **NOT** — don't animate just because you can. Static is fine when there's nothing to communicate.

## How it should feel

- **Fast.** Most UI transitions 150–250ms. Entrances slightly longer (200–350ms). Anything
  >400ms on a routine interaction feels sluggish.
- **Natural easing.** Use ease-out for entrances (fast→settle), ease-in-out for moves. Avoid
  linear (robotic) except for continuous/looping motion. Spring physics for playful/organic feel.
- **Small distances.** Enter from a few px / small scale (0.96→1), not from far across the screen.
- **One thing at a time.** Don't animate everything at once; stagger lists (~30–60ms apart).

## What to animate

- Page/route and tab transitions (subtle fade/slide).
- List/grid items entering (staggered).
- Hover/press microinteractions (scale, color, elevation) — keep them tiny.
- State changes (loading→loaded, value updates) with a brief transition.
- Modals/sheets entering from their anchor edge, with backdrop fade.

## Implementation (React default: framer-motion)

```tsx
import { motion, AnimatePresence } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.25, ease: 'easeOut' }}
/>
```
Use the project's existing animation library if it already has one. For CSS-only stacks,
prefer `transition` + `@keyframes` with the same timing/easing principles.

## Accessibility (non-negotiable)

Respect reduced motion. Gate non-essential motion:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```
In framer-motion, use `useReducedMotion()` to drop transforms and keep only opacity/instant states.
