---
term: "z-index"
slug: z-index
aliases: ["layer order", "stacking order", "z-order"]
fields: ["frontend-ui", "game-design"]
topics: ["layout", "layering"]
level: beginner
short_definition: "A number that sets which of several overlapping elements is drawn on top."
example_prompt: "The dropdown in NavMenu.tsx is hidden behind the hero image. Fix it with z-index: give the dropdown z-index 50 and make sure its parent creates the stacking context. Do not raise any other z-index above 50."
vague_phrases:
  - "put this in front of that"
  - "the menu is hiding behind the picture"
  - "the menu overlaps the header"
ai_mistake: "An AI may keep raising z-index to 9999 on the wrong element, because a parent stacking context traps the child and the number never competes with the other element."
related: ["sticky-position", "fixed-position"]
sources:
  - title: "MDN: z-index"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/z-index"
    supports: "Sets the z-order of a positioned element and its descendants or flex and grid items; larger z-index covers smaller when elements overlap."
  - title: "MDN: Stacking context"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context"
    supports: "A stacking context is a three-dimensional model of elements along a z-axis and determines how overlapping content is layered."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of papers on a desk. When two sheets overlap, one is on top. z-index is the number you write on each sheet. The higher number lies on top. The "z" is the depth axis pointing toward the viewer.

## Why it exists
Screens are flat, but menus, modals and tooltips must cover other things. Without a rule for what covers what, the browser decides by document order, and a menu can end up behind an image. z-index gives an explicit order. It is also tricky: numbers only compete inside the same stacking context, so a high number in one group can still lose to a low number in another.

## Where the name comes from
In geometry, x runs across, y runs up and z runs toward or away from you. The name z-index applies the z-axis to the screen, as MDN's "z-order" wording says. The listed sources do not say who added the property.

## When prompting AI
Describe which element must sit above which, and ask the AI to find the stacking context before raising numbers. Ask for a small scale of values (for example 10, 20, 50) instead of 9999.
