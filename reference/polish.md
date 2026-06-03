# Polish — final pass + re-audit

Goal: catch the gap between "done" and "shipped". Run after craft + motion.

## Re-run the audit

Walk `audit.md` again on the new state. Did you fix the Critical/Important findings? Any new
ones introduced? Be honest — fresh eyes find what tired eyes miss.

## Polish checklist

**Alignment & consistency**
- Everything aligns to the grid. Consistent padding/radius/border across components.
- Consistent spacing rhythm — no one-off pixel values left over.

**Optical details**
- Optical alignment, not just mathematical (icons next to text, etc.).
- Consistent icon sizing/stroke weight.
- Hover/active/focus states present on every interactive element.

**Type & color**
- No contrast failures (re-check body ≥4.5:1).
- No orphaned/widowed headings; line-heights tuned.

**Motion**
- Transitions feel fast and natural, nothing sluggish or jarring.
- `prefers-reduced-motion` honored.

**States**
- Empty / loading / error all designed and reachable.

**Responsive**
- Verify mobile AND desktop. No overflow, no broken reflow, touch targets ≥44px.

**Templated check**
- Step back: does it still look like a generic kit? Find the one detail that gives it a
  point of view and make sure it survived.

**Functional integrity**
- Nothing in data/state logic broke. The enhancement was visual/interaction only.

## Output

A short "what changed / what's verified / known gaps" summary. If `impeccable` is installed,
prefer its `polish.md`; this file is the fallback.
