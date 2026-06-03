# Audit — diagnose before you touch

Goal: produce a concrete, prioritized problem list for the current UI. No fixes yet.

## How to audit

1. **Look at the real screen.** Read the actual component/page code and, if possible,
   screenshot it. Don't audit from imagination.
2. **Walk the checklist below.** For each item, note specific instances with file:line.
3. **Prioritize.** Tag each finding Critical / Important / Nice-to-have.

## Checklist

**Hierarchy**
- Is the most important element visually the most prominent? Or is everything the same weight?
- Clear primary action per screen? Competing CTAs?

**Spacing & rhythm**
- Consistent spacing scale, or arbitrary pixel values?
- Cramped regions / inconsistent gaps between sibling groups?
- Enough breathing room around primary content?

**Typography**
- Real scale with weight contrast (≥1.25 ratio between steps), or flat sizes?
- Body line length capped ~65–75ch?
- More than 3 font families (reads as indecision)?

**Color & contrast**
- Body text ≥4.5:1 against its background; large text ≥3:1. Muted-gray-on-tinted-white is the #1 failure.
- Does color carry meaning consistently, or is it decorative noise?

**Depth & surface**
- Flat and lifeless, or is elevation used with intent (shadows/borders/layering)?
- Overused shadows that muddy the layout?

**Monotony / templated feel**
- Does it look like a generic UI kit? Where's the point of view?
- Any single detail that makes it memorable, or is it forgettable?

**Motion**
- Any feedback on interaction (hover/press/focus)? Or dead-static?
- Jarring/instant state changes that should ease?

**States & edges**
- Empty, loading, error states designed — or afterthoughts?
- Responsive behavior at mobile and desktop breakpoints?

**Accessibility**
- Focus visible? Hit targets ≥44px? `prefers-reduced-motion` respected?

## Output

A short list like:
- **[Critical]** Primary CTA has same weight as secondary links — no clear action. `Hero.tsx:40`
- **[Important]** Body text is `#9aa` on `#f7f8fa` → ~2.9:1, fails contrast. `globals.css:12`
- **[Nice]** Cards are flat; a subtle elevation would add depth. `Card.tsx`

Hand this list to the **direction** and **craft** phases.
